// 00 처음: 홍보물 표기가 나타나고 머리 물음과 큰 제목.
// 밝은 판: media.md 「화면 밖 장면」 처음 — desk 위에 흩어진 흰 파일 카드(sh-1), 옮겨지는 것만 sh-2.
//          마지막에 「재고 현황」 카드가 손에 들리듯 떠서(sh-2) 다음 장면의 시트로 이어진다.
// 어두운 판: 「어두운 홍보물 판」 그대로(카드 없음, 강조 말에 빛 번짐 한 번).
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DOWN, DUR, IN, clamp, lerp } from "../core/time";
import { isDark } from "../core/theme";
import { wordmark, WORDMARK_DUR } from "../parts/brand";
import { icon } from "../parts/icon";
import { div } from "../parts/sheet";
import { OPEN } from "../script";

const CARDS = isDark ? [] : OPEN.cards;
const tl = new Timeline()
  .wait(0.3)
  .act("logo", WORDMARK_DUR)
  .act("cards", CARDS.length ? 0.6 + (CARDS.length - 1) * 0.25 : 0)
  .say(OPEN.say)
  .act("q", 0.5)
  .act("title", 0.7)
  .act("glow", isDark ? DUR.glow : 0)
  .wait(1.0)
  .act("pick", CARDS.length ? 0.5 : 0)
  .wait(0.6)
  .end(0.3);

let wm: ReturnType<typeof wordmark>, q: HTMLElement, title: HTMLElement, em: HTMLElement;
let cards: HTMLElement[] = [];

export const open: Scene = {
  id: "00",
  name: "처음",
  tl,
  mount(root) {
    wm = wordmark(root, 54);
    Object.assign(wm.el.style, { left: "120px", top: "96px" });
    cards = CARDS.map((c) => {
      const el = div("fcard", root);
      el.appendChild(icon("FileSpreadsheet", 44));
      const tx = div("", el);
      tx.append(document.createTextNode(c.name));
      const sm = document.createElement("small");
      sm.textContent = c.from;
      tx.appendChild(sm);
      Object.assign(el.style, { left: `${c.x}px`, top: `${c.y}px` });
      return el;
    });
    q = div("big-q", root, OPEN.q);
    Object.assign(q.style, { left: "120px", top: "420px" });
    title = div("big-t", root);
    Object.assign(title.style, { left: "116px", top: "480px" });
    const [a, b, c] = OPEN.title;
    title.append(document.createTextNode(a), document.createElement("br"), document.createTextNode(b));
    em = document.createElement("em");
    em.textContent = c;
    title.appendChild(em);
  },
  render(t) {
    wm.render(t - tl.start("logo"));
    // 카드가 차례로 책상에 놓인다: 옮겨지는 동안 sh-2, 놓이면 sh-1
    cards.forEach((el, i) => {
      const c = CARDS[i];
      const p = clamp((t - tl.start("cards") - i * 0.25) / 0.6);
      const d = DOWN(p);
      const picked = c.pick ? IN(tl.p("pick", t)) : 0;
      const lift = lerp(-40, 0, d) - picked * 16;
      el.style.opacity = String(clamp(p * 3));
      el.style.transform = `translateY(${lift}px) rotate(${c.rot}deg) scale(${1 + picked * 0.02})`;
      el.style.boxShadow = p < 1 || picked > 0 ? "var(--sh-2)" : "var(--sh-1)";
      el.style.zIndex = c.pick ? "2" : "1";
    });
    const pq = IN(tl.p("q", t)), pt = IN(tl.p("title", t));
    q.style.opacity = String(pq);
    q.style.transform = `translateY(${lerp(12, 0, pq)}px)`;
    title.style.opacity = String(pt);
    title.style.transform = `translateY(${lerp(16, 0, pt)}px)`;
    // 빛 번짐은 어두운 판에만(밝은 판은 hand 색만)
    em.style.textShadow = isDark ? `0 0 22px rgba(52,198,114,${(0.4 * tl.p("glow", t)).toFixed(2)})` : "none";
  },
};
