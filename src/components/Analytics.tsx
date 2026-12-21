"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA_ID, ready, track } from "@/lib/track";

// 누른 것이 화면의 어느 자리에 있었는지
function areaOf(node: Element) {
  if (node.closest(".menu-sheet")) return "mobile_menu";
  if (node.closest("header")) return "header";
  if (node.closest("footer")) return "footer";
  const section = node.closest("section[aria-labelledby]");
  return section?.getAttribute("aria-labelledby") || "body";
}

const label = (node: Element) => (node.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);

export default function Analytics() {
  const pathname = usePathname();

  // 화면을 옮길 때마다 페이지 보기 한 번. 처음 연 화면은 구글 태그가 보내므로 여기서는 보내지 않는다
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    const last = lastPath.current;
    lastPath.current = pathname;
    if (last === null) {
      ready();
      return;
    }
    if (last === pathname) return;
    track("page_view", {
      page_path: pathname,
      page_location: location.href,
      page_title: document.title,
    });
  }, [pathname]);

  // 얼마나 내려 읽었는지, 어느 구역까지 봤는지 (화면마다 새로 센다)
  useEffect(() => {
    if (!GA_ID) return;
    const marks = [25, 50, 75, 90];
    const done = new Set<number>();
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      if (room < 200) return;
      const percent = Math.round((scrollY / room) * 100);
      for (const mark of marks) {
        if (percent >= mark && !done.has(mark)) {
          done.add(mark);
          track("scroll_depth", { percent: mark, page_path: pathname });
        }
      }
    };
    addEventListener("scroll", onScroll, { passive: true });

    const seen = new Set<string>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("aria-labelledby");
          if (!entry.isIntersecting || !id || seen.has(id)) continue;
          seen.add(id);
          track("section_view", { section: id, page_path: pathname });
        }
      },
      { threshold: 0.4 },
    );
    document
      .querySelectorAll("main section[aria-labelledby]")
      .forEach((node) => watcher.observe(node));

    return () => {
      removeEventListener("scroll", onScroll);
      watcher.disconnect();
    };
  }, [pathname]);

  // 누른 것, 영상, 문의서, Prism 소개
  useEffect(() => {
    if (!GA_ID) return;
    const page = () => location.pathname;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest) return;

      const link = target.closest("a");
      if (link) {
        const href = link.getAttribute("href") || "";
        const base = { area: areaOf(link), label: label(link), page_path: page() };
        if (href.startsWith("tel:")) track("contact_phone_click", base);
        else if (href.startsWith("mailto:")) {
          track("contact_email_click", {
            ...base,
            kind: href.includes("dev@") ? "dev" : "company",
          });
        } else if (href === "/contact") track("cta_contact_click", base);
        else if (href.startsWith("/")) track("nav_click", { ...base, to: href });
        return;
      }

      const tab = target.closest(".pj-tabs button");
      if (tab) {
        const name = (tab.childNodes[0]?.textContent || "").trim();
        track("project_filter", { sector: name });
      }
    };

    const startedForms = new WeakSet<Element>();
    const onFocus = (event: FocusEvent) => {
      const form = (event.target as Element | null)?.closest?.("form");
      if (!form || startedForms.has(form) || !location.pathname.startsWith("/contact")) return;
      startedForms.add(form);
      track("inquiry_start", {});
    };

    const played = new WeakSet<Element>();
    const onPlay = (event: Event) => {
      const video = event.target as HTMLVideoElement;
      if (video.tagName !== "VIDEO" || played.has(video)) return;
      played.add(video);
      track("video_play", { page_path: page() });
    };
    const onEnded = (event: Event) => {
      if ((event.target as Element).tagName === "VIDEO")
        track("video_complete", { page_path: page() });
    };

    const tourSeen = new Set<string>();
    const onTour = (event: Event) => {
      const step = (event as CustomEvent<string>).detail;
      if (!step || tourSeen.has(step)) return;
      tourSeen.add(step);
      track("prism_tour_step", { step, page_path: page() });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("play", onPlay, true);
    document.addEventListener("ended", onEnded, true);
    addEventListener("prism-tour", onTour);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("play", onPlay, true);
      document.removeEventListener("ended", onEnded, true);
      removeEventListener("prism-tour", onTour);
    };
  }, []);

  if (!GA_ID) return null;
  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
    />
  );
}
