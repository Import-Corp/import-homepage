"use client";

import { useEffect } from "react";

export default function LayerMotion() {
  useEffect(() => {
    const box = document.querySelector<HTMLElement>(".lyr");
    if (!box) return;
    const controller = new AbortController();
    const { signal } = controller;
    box.querySelectorAll<HTMLElement>("[data-l]").forEach((item) => {
      const on = () => box.setAttribute("data-hi", item.dataset.l ?? "");
      const off = () => box.removeAttribute("data-hi");
      item.tabIndex = 0;
      item.addEventListener("mouseenter", on, { signal });
      item.addEventListener("mouseleave", off, { signal });
      item.addEventListener("focus", on, { signal });
      item.addEventListener("blur", off, { signal });
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return () => controller.abort();

    box.classList.add("ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        box.classList.add("play");
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(box);
    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, []);

  return null;
}
