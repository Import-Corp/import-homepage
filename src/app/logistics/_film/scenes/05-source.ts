// 05 값마다 출처: 칸을 고르면 옆 판 「근거」에 그 값이 온 곳이 열린다. 세 칸, 세 갈래(받은 자료, 다른 데이터셋, 양식 수식).
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DUR, IN, MOVE, clamp, lerp } from "../core/time";
import { COMPANY, DEC, FILE_DEC, NOV, REPORT_HEADER_ROW as HR, WAREHOUSE } from "../data";
import { icon, type IconName } from "../parts/icon";
import { div } from "../parts/sheet";
import { EASY, SOURCE, UI } from "../script";
import { CAM_REPORT, ReportView } from "./_report";

const tl = new Timeline()
  .cap(SOURCE.one)
  .wait(0.7) // 문서 화면이 들어온 뒤 첫 칸을 고르기 전 여유(사용자 12/7)
  .act("pick1", 0.25)
  .wait(0.3)
  .act("cam", DUR.camera)
  .act("panel", 0.5)
  .wait(0.8)
  .cap(SOURCE.two)
  .act("pick2", 0.25)
  .wait(1.0)
  .cap(SOURCE.three)
  .act("pick3", 0.25)
  .wait(1.2)
  .end(0.4);

const R = HR + 1; // 첫 품목 행(세제2L)
const PICKS = [{ r: R, c: 2 }, { r: R, c: 4 }, { r: R, c: 5 }];

type Line = { k: string; ic?: [IconName, string]; v: string; mono?: boolean };
const CARDS: Line[][] = [
  [
    { k: "자료", ic: ["Layers", "evid"], v: "재고 현황" },
    { k: "보낸 곳", v: WAREHOUSE },
    { k: "원본", v: `${FILE_DEC}  C5`, mono: true },
    { k: EASY.day, ic: ["CalendarClock", "ink-2"], v: DEC },
  ],
  [
    { k: "자료", ic: ["Layers", "evid"], v: EASY.codeTable },
    { k: "보낸 곳", v: COMPANY },
    { k: "원본", v: `01 ${EASY.codeTable}.xlsx  C5`, mono: true },
    { k: EASY.day, ic: ["CalendarClock", "ink-2"], v: NOV },
  ],
  [
    { k: "자료", ic: ["Sigma", "ink-2"], v: EASY.docFormula },
    { k: "수식", v: `=C${R + 1}*E${R + 1}`, mono: true },
    { k: EASY.inputs, ic: ["Layers", "evid"], v: "재고 현황  C5" },
    { k: "", ic: ["Layers", "evid"], v: `${EASY.codeTable}  C5` },
  ],
];

let rep: ReportView, panel: HTMLElement, bodies: HTMLElement[] = [];

export const source: Scene = {
  id: "05",
  name: "값마다 출처",
  tl,
  mount(root) {
    rep = new ReportView(root);
    panel = div("ev", rep.sh.el);
    const h = document.createElement("h4");
    h.textContent = UI.evidence;
    panel.appendChild(h);
    const stack = div("", panel);
    stack.style.display = "grid";
    bodies = CARDS.map((lines) => {
      const b = div("ev-body", stack);
      b.style.gridArea = "1 / 1";
      for (const l of lines) {
        if (l.k) div("ev-k", b, l.k);
        const v = div(`ev-v${l.mono ? " mono" : ""}`, b);
        if (l.ic) v.appendChild(icon(l.ic[0], 14, l.ic[1]));
        v.appendChild(document.createTextNode(l.v));
      }
      return b;
    });
  },
  render(t) {
    const k = tl.on("pick3", t) ? 2 : tl.on("pick2", t) ? 1 : tl.on("pick1", t) ? 0 : -1;
    const pc = MOVE(tl.p("cam", t));
    // 옆 판 자리를 비키며 물러남(움직임 앞에만)
    rep.render({
      cam: { x: lerp(CAM_REPORT.x, 455, pc), y: lerp(CAM_REPORT.y, 150, pc), s: lerp(CAM_REPORT.s, 1.95, pc) },
      applied: true,
      pick: k >= 0 ? PICKS[k] : null,
    });
    const pp = IN(tl.p("panel", t));
    Object.assign(panel.style, { left: `${rep.sh.w + 24}px`, top: "0px", opacity: String(pp), transform: `translateX(${lerp(16, 0, pp)}px)` });
    // 근거 내용은 고른 칸을 따라 200ms 로 바뀐다
    const sw = [0, tl.start("pick2"), tl.start("pick3")];
    bodies.forEach((b, i) => {
      const a = sw[i], nx = sw[i + 1] ?? Infinity;
      const o = i === 0 ? (t < nx ? 1 : 1 - clamp((t - nx) / DUR.fade)) : clamp((t - a) / DUR.fade) * (t < nx ? 1 : 1 - clamp((t - nx) / DUR.fade));
      b.style.opacity = String(o);
    });
  },
};
