// 원판이 되는 단추(PressButton) — 기록되는 일: 솟음 → 누름(80ms) → 배어듦(200ms) → 자취(550ms) → 새김.
// 영상은 제품 시간을 늘려 쓴다. 누르기 전 0.5초 이상 놓인 채 머문다(media.md 「다시 그린 장면」 누름).

import { icon } from "./icon";
import { clamp, lerp, seg } from "../core/time";

export const PRESS_DUR = 1.1;

export function pressButton(parent: HTMLElement, text: string, etched: string) {
  const plate = document.createElement("div");
  plate.className = "pb-plate";
  const b = document.createElement("div");
  b.className = "pb";
  b.textContent = text;
  const etch = document.createElement("div");
  etch.className = "pb-etch";
  etch.append(icon("Check", 14), document.createTextNode(etched));
  b.appendChild(etch);
  plate.appendChild(b);
  parent.appendChild(plate);

  return {
    el: plate,
    /** p: 누름 진행 0~1(PRESS_DUR 동안) */
    render(p: number) {
      const s = p * PRESS_DUR;
      const down = seg(s, 0, 0.12); // 누름
      const soak = seg(s, 0.12, 0.42); // 배어듦: 색이 원판으로
      const trace = seg(s, 0.42, 1.0); // 자취: 눌린 자국이 판과 같아짐
      const etchIn = seg(s, 0.55, 0.8); // 새김
      b.style.boxShadow = p <= 0 ? "var(--sh-raise)" : trace < 1 ? (down < 1 ? "var(--sh-sunk)" : "var(--sh-dent)") : "none";
      b.style.transform = `scale(${lerp(1, 0.97, down * (1 - soak))})`;
      b.style.background = soak > 0 ? `color-mix(in srgb, var(--plate) ${Math.round(soak * 100)}%, var(--hand))` : "var(--hand)";
      b.style.color = soak > 0.3 ? "transparent" : "var(--paper)";
      etch.style.opacity = String(etchIn);
      etch.style.transform = `translateY(${lerp(1, 0, clamp(etchIn))}px)`;
      plate.style.background = "var(--surface)";
      if (soak >= 1) b.style.background = "var(--plate)";
    },
  };
}
