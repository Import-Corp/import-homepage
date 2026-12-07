// 토큰: design-system/tokens.json 을 그대로 읽어 CSS 변수로 건다(값을 여기 다시 적지 않는다).
// 어두운 홍보물 판 dk-* 는 tokens.json 에 없어 media.md 「어두운 홍보물 판 — 토큰」 표의 값을 옮겼다. 그 표가 바뀌면 여기도.

import tokens from "../design/tokens.json";

interface Tok { name: string; value: string }

export const DK = {
  "dk-bg": "#0f1115",
  "dk-pool": "#15181d", // 물체 뒤 빛 웅덩이(바탕 설명의 #15181d)
  "dk-obj-top": "#262a32",
  "dk-obj-bot": "#16181d",
  "dk-well": "#0b0c0f",
  "dk-line": "rgba(255,255,255,.08)",
  "dk-line-strong": "rgba(255,255,255,.24)",
  "dk-rim": "rgba(255,255,255,.14)",
  "dk-ink": "#eef0f3",
  "dk-ink-2": "#b9bfc9",
  "dk-muted": "#8b919c",
  "dk-hand": "#34c672",
  "dk-glow": "rgba(52,198,114,.55)",
  "dk-stop": "#f2705f",
  "dk-evid": "#8fa9ef",
} as const;

/** 빛 받은 물체의 깊은 그림자(1080p 는 두 배) — media.md 「빛 받은 물체」 */
export const DK_DEEP = "0 60px 120px rgba(0,0,0,.55), 0 16px 32px rgba(0,0,0,.35)";

export function applyTokens(el: HTMLElement) {
  const t = tokens as unknown as Record<string, { tokens?: Tok[]; groups?: { styles: { name: string; fontSize: string; lineHeight: number; fontWeight: number }[] }[] }>;
  for (const g of ["color", "spacing", "radius", "shadow", "size", "motion"]) {
    for (const k of t[g]?.tokens ?? []) el.style.setProperty(`--${k.name}`, k.value);
  }
  for (const gr of t.type?.groups ?? []) {
    for (const s of gr.styles) {
      el.style.setProperty(`--fs-${s.name}`, s.fontSize);
      el.style.setProperty(`--lh-${s.name}`, String(s.lineHeight));
      el.style.setProperty(`--fw-${s.name}`, String(s.fontWeight));
    }
  }
  for (const [k, v] of Object.entries(DK)) el.style.setProperty(`--${k}`, v);
}
