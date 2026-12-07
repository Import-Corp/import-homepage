"use client";
// Prism 물류 재고 소개 영상(약 59초, 지금은 자막만). 같은 폴더 page.tsx 가 놓는다. 영상 코드는 _film/.
// 영상은 섀도 DOM 안에서 그려져 홈페이지 스타일(Tailwind 초기화 등)과 서로 섞이지 않는다.
// 영상 코드는 브라우저에서만 불러온다(서버 렌더링 때는 빈 상자).
// 이 파일과 _film/ 은 workspace-engine 의 docs/film 에서 export-next.ts 로 만든 것이다. 손으로 고치지 말고 그쪽에서 고쳐 다시 내보낸다.

import { useEffect, useRef, type CSSProperties } from "react";

export interface PrismFilmProps {
  /** 판. 기본 light. 한 페이지에서 처음 정한 판으로 고정된다(영상 시간표가 불러올 때 판을 읽음) */
  theme?: "light" | "dark";
  /** 처음에 나레이션 소리를 켤지. 기본 true. 소리는 방문자가 재생을 누른 뒤에만 난다 */
  voice?: boolean;
  className?: string;
  style?: CSSProperties;
}

type Entry = typeof import("./_film/entry");

export default function PrismFilm({ theme = "light", voice = true, className, style }: PrismFilmProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    const g = globalThis as { __PRISM_FILM_THEME__?: "light" | "dark" };
    g.__PRISM_FILM_THEME__ ??= theme;

    import("./_film/entry").then((m: Entry) => {
      if (cancelled) return;
      m.ensureFonts();
      const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
      root.innerHTML = "";
      const css = document.createElement("style");
      css.textContent = m.STYLES;
      const app = document.createElement("div");
      app.className = "pf-app";
      app.setAttribute("aria-label", "Prism 소개 영상");
      root.append(css, app);
      el.style.aspectRatio = "auto";
      destroy = m.startPlayer(m.SCENES, app, { ui: "simple", limit: m.LIMIT, voice, poster: m.POSTER, voiceUrl: (f) => m.VOICE_URLS[f] ?? "" }).destroy;
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [theme, voice]);

  // 불러오기 전에도 16:9 자리를 잡아 둔다(불러온 뒤에는 영상 + 재생 막대 높이)
  return <div ref={ref} className={className} style={{ display: "block", width: "100%", aspectRatio: "16 / 9", ...style }} />;
}
