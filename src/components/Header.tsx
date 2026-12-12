"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";

type Item = {
  label: string;
  href: string;
  panel?: { label: string; href: string; note: string }[];
};

const menu: Item[] = [
  {
    label: "회사",
    href: "/company",
    panel: [
      { label: "회사 소개", href: "/company", note: "어떤 회사이고 무엇을 해 왔는지" },
      { label: "조직", href: "/org", note: "누가 어떤 일을 맡는지" },
      { label: "오시는 길", href: "/location", note: "주소와 지도" },
    ],
  },
  {
    label: "사업",
    href: "/development",
    panel: [
      {
        label: "회사 프로그램 만들기",
        href: "/development",
        note: "고객 회사 안에서 함께 만드는 프로그램",
      },
      {
        label: "반복적인 일 줄이기",
        href: "/service",
        note: "손으로 옮겨 적던 일을 AI가 대신",
      },
      {
        label: "시작하는 순서",
        href: "/process",
        note: "첫 상담부터 쓰는 동안까지",
      },
    ],
  },
  {
    label: "기술",
    href: "/technology",
    panel: [
      { label: "핵심 기술", href: "/technology", note: "문서 일을 AI가 돕게 하는 여덟 가지" },
      { label: "활용 사례", href: "/use-cases", note: "실제 일에서 쓰이는 모습 (Use Cases)" },
      { label: "일하는 방식", href: "/fde", note: "고객 회사 안에서 함께 만듭니다 (FDE)" },
    ],
  },
  {
    label: "제품",
    href: "/prism",
    panel: [
      {
        label: "Prism",
        href: "/prism",
        note: "쓰던 엑셀 파일 그대로 쓰는 우리 제품",
      },
      {
        label: "물류 재고",
        href: "/logistics",
        note: "받은 파일에서 바뀐 칸만 반영 (영상)",
      },
      {
        label: "이커머스 재고",
        href: "/ecommerce",
        note: "날짜만 바꾸면 숫자가 따라 바뀜 (영상)",
      },
    ],
  },
  { label: "해 온 일", href: "/projects" },
];

function Icon({
  children,
  size = 20,
  className,
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [sheet, setSheet] = useState<"closed" | "open" | "closing">("closed");
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const sheetBox = useRef<HTMLDivElement>(null);
  const isCurrent = (item: Item) =>
    item.panel
      ? item.panel.some((sub) => sub.href === pathname)
      : pathname === item.href || pathname.startsWith(item.href + "/");

  const closeSheet = (restoreFocus = true) => {
    setSheet((now) => (now === "open" ? "closing" : now));
    if (restoreFocus) menuButton.current?.focus();
  };
  const leave = () => {
    setPanel(null);
    setDismissed(true);
    closeSheet(false);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  useEffect(() => {
    if (sheet === "closed") return;
    if (sheet === "closing") {
      const timer = setTimeout(() => setSheet("closed"), 170);
      return () => clearTimeout(timer);
    }
    sheetBox.current?.getBoundingClientRect();
    document.documentElement.classList.add("menu-open");
    closeButton.current?.focus();
    const wide = window.matchMedia("(min-width: 721px)");
    const onWide = () => wide.matches && setSheet("closing");
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.classList.remove("menu-open");
      wide.removeEventListener("change", onWide);
    };
  }, [sheet]);

  useEffect(() => {
    const onTouch = (event: globalThis.TouchEvent) => {
      if (!(event.target as Element).closest?.(".nav-item")) setPanel(null);
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      if (document.documentElement.classList.contains("menu-open")) {
        setSheet("closing");
        menuButton.current?.focus();
      }
      const active = document.activeElement;
      if (active instanceof HTMLElement && active.closest(".nav-item")) active.blur();
    };
    const onBack = () => {
      setPanel(null);
      setSheet("closed");
    };
    const onSamePage = (event: globalThis.MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (event.ctrlKey || event.metaKey || event.shiftKey || !link || link.target) return;
      if (link.origin === location.origin && link.pathname === location.pathname) {
        window.scrollTo({ top: 0 });
      }
    };
    document.addEventListener("click", onSamePage);
    window.addEventListener("popstate", onBack);
    document.addEventListener("touchstart", onTouch, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onSamePage);
      window.removeEventListener("popstate", onBack);
      document.removeEventListener("touchstart", onTouch);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const openOnTouch = (event: TouchEvent, label: string) => {
    if (panel === label) return;
    event.preventDefault();
    setDismissed(false);
    setPanel(label);
  };

  const onSheetKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const stops = event.currentTarget.querySelectorAll<HTMLElement>("a, button");
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className="top">
        <div className="wrap">
          <Link href="/" aria-label="IMPORT 처음으로" onClick={leave}>
            <img
              className="logo"
              src="/import-logo-light.svg"
              alt="IMPORT"
              width={131}
              height={30}
            />
          </Link>
          <nav className="nav" aria-label="메뉴">
            {menu.map((item) =>
              item.panel ? (
                <div
                  key={item.label}
                  className={["nav-item", panel === item.label && "open", dismissed && "dismissed"]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseEnter={() => setDismissed(false)}
                  onFocus={() => setDismissed(false)}
                >
                  <Link
                    className="nav-link"
                    href={item.href}
                    aria-haspopup="true"
                    aria-current={isCurrent(item) || undefined}
                    onClick={leave}
                    onTouchEnd={(event) => openOnTouch(event, item.label)}
                  >
                    {item.label}
                    <Icon className="nav-chev" size={14}>
                      <path d="m6 9 6 6 6-6" />
                    </Icon>
                  </Link>
                  <div className="nav-panel" style={{ "--cols": 3 } as CSSProperties}>
                    {item.panel.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        aria-current={sub.href === pathname ? "page" : undefined}
                        onClick={leave}
                      >
                        <b>{sub.label}</b>
                        <span>{sub.note}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  className="nav-link"
                  href={item.href}
                  aria-current={isCurrent(item) || undefined}
                  onClick={leave}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Link className="btn btn-line" href="/contact" onClick={leave}>
            문의하기
          </Link>
          <button
            ref={menuButton}
            className="menu-btn"
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={sheet === "open"}
            aria-controls="menu-sheet"
            onClick={() => setSheet("open")}
          >
            <Icon>
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </Icon>
          </button>
        </div>
      </header>
      <div className="menu-veil" hidden={sheet === "closed"} onClick={() => closeSheet()} />
      <div
        ref={sheetBox}
        className="menu-sheet"
        id="menu-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="메뉴"
        hidden={sheet === "closed"}
        onKeyDown={onSheetKey}
      >
        <div className="menu-head">
          <span className="menu-grip" aria-hidden="true" />
          <button
            ref={closeButton}
            className="menu-close"
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => closeSheet()}
          >
            <Icon>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </Icon>
          </button>
        </div>
        <div className="menu-list">
          {menu.map((item) => (
            <div key={item.label} className="menu-group">
              {item.panel ? (
                <>
                  <p className="menu-name">{item.label}</p>
                  {item.panel.map((sub) => (
                    <Link
                      key={sub.href}
                      className="menu-sub"
                      href={sub.href}
                      aria-current={sub.href === pathname ? "page" : undefined}
                      onClick={leave}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  className="menu-top"
                  href={item.href}
                  aria-current={isCurrent(item) || undefined}
                  onClick={leave}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="menu-foot">
          <Link className="btn btn-main" href="/contact" onClick={leave}>
            문의하기
          </Link>
        </div>
      </div>
    </>
  );
}
