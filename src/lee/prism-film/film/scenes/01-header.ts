// 01 머리글 지정: 받은 「재고 현황」 파일의 넷째 줄을 머리글로 짚고, 열마다 회사 개념이 붙고, 수락하면 데이터셋이 된다.
// 부품: HeaderHandle(손잡이 · 이름표), HeaderDefine(개념 줄), DraftSettle(초안이 내려앉음), PressButton, RangeLabel.
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DOWN, DUR, IN, clamp, lerp } from "../core/time";
import { FILE_NOV, WAREHOUSE_HEADER_ROW as HR, warehouseSheet } from "../data";
import { icon } from "../parts/icon";
import { pressButton, PRESS_DUR } from "../parts/press";
import { STRIP_H, Sheet, conceptCell, div, place, rangeLabel } from "../parts/sheet";
import { HEADER, UI } from "../script";

const N = 6;
const tl = new Timeline()
  .cap(HEADER.pick)
  .act("enter", 0.9)
  .wait(0.3)
  .act("draft", 0.4)
  .wait(0.8)
  .cap(HEADER.concept)
  .act("strip", 0.6)
  .act("cells", 0.4 + (N - 1) * DUR.step)
  .wait(0.6)
  .act("asof", 0.4)
  .cap(HEADER.accept)
  .act("btn", 0.3)
  .wait(DUR.beforePress)
  .act("press", PRESS_DUR)
  .act("settle", DUR.settle + (N - 1) * 0.03)
  .act("range", 0.5)
  .wait(0.6)
  .end(0.4);

// 열마다 회사 개념(역할 아이콘, 색, 이름 — 머리글과 다를 때만, 오른쪽 한 자리)
const CONCEPTS: [Parameters<typeof conceptCell>[1], string, string, string][] = [
  ["KeyRound", "def-ink", "창고 코드", ""],
  ["Network", "def", "창고 품명", ""],
  ["Network", "def", "가용 재고", ""],
  ["Network", "def", "보류 재고", ""],
  ["Network", "def", "재고 합계", ""],
  ["CirclePlus", "warn-ink", "", ""],
];

let sh: Sheet, draft: HTMLElement, h1: HTMLElement, h2: HTMLElement, tag: HTMLElement, asof: HTMLElement, strip: HTMLElement, rng: HTMLElement;
let cells: HTMLElement[] = [];
let btn: ReturnType<typeof pressButton>, btnWrap: HTMLElement, label: ReturnType<typeof rangeLabel>;

export const header: Scene = {
  id: "01",
  name: "제목 줄 지정",
  tl,
  mount(root) {
    sh = new Sheet(warehouseSheet(), [84, 150, 84, 84, 84, 110], { name: FILE_NOV, numCols: [2, 3, 4], boldRows: [HR], titleRow: 0 });
    root.appendChild(sh.el);
    const L = sh.layer;
    strip = div("strip", L);
    const si = div("strip-ic", strip);
    si.appendChild(icon("Network", 14));
    cells = CONCEPTS.map(([ic, cls, name, right]) => conceptCell(strip, ic, cls, name, right));
    asof = div("mk-def", L);
    draft = div("mk-draft", L);
    h1 = div("hh", L);
    h2 = div("hh", L);
    tag = div("hh-tag", L, UI.headerTag);
    rng = div("mk-rng", L);
    label = rangeLabel(L);
    btnWrap = div("", sh.el);
    btnWrap.style.position = "absolute";
    btn = pressButton(btnWrap, UI.accept, UI.accepted);
  },
  render(t) {
    // 들어옴: 아래에서 놓이듯
    const pe = DOWN(tl.p("enter", t));
    sh.el.style.opacity = String(clamp(tl.p("enter", t) * 2.5));
    sh.camera({ x: sh.w / 2, y: 170 - lerp(40, 0, pe), s: 2.2 });

    // 개념 줄 열림(머리글 아래 행이 내려감)
    const ps = IN(tl.p("strip", t));
    sh.setStrip(HR, STRIP_H * ps);
    const sb = sh.stripBox();
    place(strip, sb);
    strip.style.display = ps > 0 ? "" : "none";
    const settle = tl.p("settle", t);
    cells.forEach((c, i) => {
      const col = sh.col(i);
      Object.assign(c.style, { left: `${col.x + 2}px`, width: `${col.w - 4}px` });
      const pc = IN(tl.pi("cells", t, i, 0.4, DUR.step));
      const pd = DOWN(clamp((t - tl.start("settle") - i * 0.03) / DUR.settle));
      c.style.opacity = String(pc);
      c.classList.toggle("draft", pd < 0.5);
      c.style.transform = `translateY(${lerp(-2, 0, pd) * (pc > 0 ? 1 : 0)}px)`;
      c.style.boxShadow = pd < 1 && pc > 0 ? `0 ${lerp(3, 0, pd)}px ${lerp(5, 0, pd)}px rgba(15,23,42,.16)` : "none";
    });

    // 머리글 초안 테두리 · 손잡이 · 이름표 → 수락하면 def
    const hb = sh.box(HR, 0, HR, 5);
    const pd = tl.p("draft", t);
    const accepted = settle > 0;
    place(draft, hb);
    draft.className = accepted ? "mk-def" : "mk-draft";
    draft.style.opacity = String(pd);
    place(h1, { x: hb.x - 5, y: hb.y - 5, w: 10, h: 10 });
    place(h2, { x: hb.x + hb.w - 5, y: hb.y + hb.h - 5, w: 10, h: 10 });
    for (const h of [h1, h2]) { h.style.opacity = String(pd); h.classList.toggle("def", accepted); }
    place(tag, { x: hb.x + hb.w - 66, y: hb.y - 22, w: 62, h: 18 });
    tag.style.width = "auto";
    tag.style.opacity = String(pd * (1 - IN(settle)));
    for (let c = 0; c < N; c++) sh.cell(HR, c).classList.toggle("hdr-def", accepted);

    // 기준일 칸
    place(asof, sh.box(2, 1));
    asof.style.opacity = String(IN(tl.p("asof", t)));

    // 수락 단추: 시트 위 오른쪽
    // 시트 위 오른쪽 빈 칸(E1:F2) 위에 뜬다 — 자막 칸에 들어가지 않게
    Object.assign(btnWrap.style, { left: `${sh.w - 96}px`, top: "20px" });
    // 범위와 라벨: 데이터셋이 됨
    const pr = IN(tl.p("range", t));

    // 단추는 할 일을 마치면 범위 라벨이 나오는 동안 물러난다(같은 자리 위아래로 맞닿지 않게)
    btnWrap.style.opacity = String(IN(tl.p("btn", t)) * (1 - clamp(pr * 2)));
    btn.render(tl.p("press", t));

    const rb = sh.box(HR, 0, HR + 8, 5);
    place(rng, rb);
    rng.style.opacity = String(pr);
    label.set("evid", "재고 현황");
    Object.assign(label.el.style, { right: `${sh.w - (rb.x + rb.w) + 4}px`, top: `${rb.y - 28}px`, opacity: String(clamp((pr - 0.5) * 2)) }); // 단추가 물러난 뒤
  },
};
