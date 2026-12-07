// 홍보물 표기 「{IMPORT}; | Prism」, 판에 맞는 로고(media.md 「홍보물 표기」).
// 나타남: 뒤 층 200ms → 앞 층이 위에서(층 어긋남의 3배) 900ms 내려앉음 → 나눔 막대와 Prism 200ms.
// 로고는 원본 파일을 그대로 쓰고, 뒤 층(#2B4C8C)과 앞 층(#F2F3F5 + 세미콜론)을 두 장으로 나눠 겹친다.


import { logoDark, logoLight } from "../design/logos";
import { DOWN, clamp, lerp, seg } from "../core/time";
import { isDark } from "../core/theme";

// 판마다 회사 로고 원본: 밝은 판 뒤 층 #D9D9D9, 어두운 판 뒤 층 #2B4C8C(media.md 「홍보물 표기」 표)
const logoRaw = isDark ? logoDark : logoLight;
const BACK = isDark ? "#2B4C8C" : "#D9D9D9";

function layer(keepBack: boolean) {
  const host = document.createElement("div");
  host.innerHTML = logoRaw.replace(/<\?xml[^>]*>/, "").replace(/<!--[\s\S]*?-->/g, "");
  const svg = host.querySelector("svg")!;
  svg.querySelectorAll("path").forEach((p) => {
    const isBack = (p.getAttribute("fill") ?? "").toUpperCase() === BACK;
    if (isBack !== keepBack) p.remove();
  });
  return svg;
}

/** prism: Prism 글자 크기(px). 로고 높이 = 1.2배, 나눔 막대 높이 = Prism 크기, 양옆 간격 0.56배. 시험판 배지는 넣지 않는다(사용자 12/7) */
export function wordmark(parent: HTMLElement, prism: number) {
  const el = document.createElement("div");
  el.className = "wm";
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", "IMPORT Prism");
  const lh = prism * 1.2, lw = lh * 4.38;
  const logo = document.createElement("div");
  logo.className = "wm-logo";
  Object.assign(logo.style, { width: `${lw}px`, height: `${lh}px` });
  const back = layer(true), front = layer(false);
  logo.append(back, front);
  const sep = document.createElement("div");
  sep.className = "wm-sep";
  Object.assign(sep.style, { width: `${prism >= 54 ? 2 : 1}px`, height: `${prism}px`, margin: `0 ${prism * 0.56}px` });
  const pr = document.createElement("div");
  pr.className = "wm-pr";
  pr.style.fontSize = `${prism}px`;
  pr.textContent = "Prism";
  el.append(logo, sep, pr);
  parent.appendChild(el);
  const drop = lh * 0.11 * 3; // 층 어긋남(앞 층 높이의 약 11%)의 3배

  return {
    el,
    /** t: 나타나기 시작한 뒤 초. 음수면 숨김 */
    render(t: number) {
      const b = seg(t, 0, 0.2), f = seg(t, 0.2, 1.1), rest = seg(t, 1.1, 1.3);
      back.style.opacity = String(b);
      front.style.opacity = String(clamp(f * 4));
      front.style.transform = `translateY(${lerp(-drop, 0, DOWN(f))}px)`;
      for (const x of [sep, pr]) x.style.opacity = String(rest);
    },
  };
}
export const WORDMARK_DUR = 1.3;
