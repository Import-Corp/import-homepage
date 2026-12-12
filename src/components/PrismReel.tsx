"use client";

import { useEffect, useRef } from "react";

// 홈에 놓는 Prism 영상. 화면에 들어오면 소리 없이 돌고, 벗어나면 멈춘다
const VIDEO = new URL("../app/ecommerce/stock-cycle.mp4", import.meta.url).href;
const POSTER = new URL("../app/ecommerce/poster.jpg", import.meta.url).href;

export default function PrismReel() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    watch.observe(video);
    return () => watch.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="cp-reel"
      src={VIDEO}
      poster={POSTER}
      controls
      playsInline
      muted
      loop
      preload="none"
      aria-label="Prism으로 쇼핑몰 재고 관리표를 채우는 영상"
    />
  );
}
