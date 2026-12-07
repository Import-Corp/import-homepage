"use client";
// Prism 이커머스 소개 영상(약 2분 48초, 소리 없음).
// 영상과 표지는 이 폴더에 같이 둔다. new URL(…, import.meta.url) 이라 번들러가 파일을 싣고 주소를 준다.

const VIDEO = new URL("./stock-cycle.mp4", import.meta.url).href;
const POSTER = new URL("./poster.jpg", import.meta.url).href;

export default function PrismEcommerce() {
  return (
    <video
      style={{ display: "block", width: "100%", aspectRatio: "16 / 9", background: "#0e1512" }}
      src={VIDEO}
      poster={POSTER}
      controls
      playsInline
      muted
      preload="metadata"
      aria-label="Prism 이커머스 소개 영상"
    />
  );
}
