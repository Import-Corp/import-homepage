// 06 끝: 큰 제목(강조 한 마디), 둘째 줄, 홍보물 표기.
// 밝은 판: media.md 「화면 밖 장면」 끝 — paper 바탕(흰 종이 하나로 정리됨), 큰 글 강조 hand, 둘째 글 ink-2.
// 어두운 판: 「어두운 홍보물 판」(강조 말에 빛 번짐 한 번).
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DUR, IN, lerp } from "../core/time";
import { isDark } from "../core/theme";
import { wordmark, WORDMARK_DUR } from "../parts/brand";
import { div } from "../parts/sheet";
import { END } from "../script";

const tl = new Timeline()
  .wait(0.3)
  .say(END.say)
  .act("title", 0.7)
  .act("glow", isDark ? DUR.glow : 0)
  .act("sub", 0.4)
  .wait(0.6)
  .act("logo", WORDMARK_DUR)
  .wait(1.8)
  .end(0.3);

let wm: ReturnType<typeof wordmark>, title: HTMLElement, em: HTMLElement, sub: HTMLElement;

export const end: Scene = {
  id: "06",
  name: "끝",
  tl,
  mount(root) {
    if (!isDark) root.style.background = "var(--paper)";
    title = div("big-t", root);
    Object.assign(title.style, { left: "116px", top: "380px" });
    title.appendChild(document.createTextNode(END.title[0]));
    em = document.createElement("em");
    em.textContent = END.title[1];
    title.appendChild(em);
    sub = div("big-s", root, END.sub);
    Object.assign(sub.style, { left: "120px", top: isDark ? "530px" : "480px" });
    wm = wordmark(root, 54);
    Object.assign(wm.el.style, { left: "120px", top: "860px" });
  },
  render(t) {
    const pt = IN(tl.p("title", t)), ps = IN(tl.p("sub", t));
    title.style.opacity = String(pt);
    title.style.transform = `translateY(${lerp(16, 0, pt)}px)`;
    em.style.textShadow = isDark ? `0 0 22px rgba(52,198,114,${(0.4 * tl.p("glow", t)).toFixed(2)})` : "none";
    sub.style.opacity = String(ps);
    wm.render(t - tl.start("logo"));
  },
};
