// 04 저장하면 회사 데이터에 기록: 「새 기준일로 맞추기」(원판 단추)를 누르면 조각이 차례로 내려앉고,
// 층 그림으로 물러나 먹지 띠에 자국이 찍히며 버전 줄에 12월 31일이 쌓인다(앞 버전은 지우지 않는다).
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DOWN, DUR, IN, clamp, pulse } from "../core/time";
import { DEC, NOV } from "../data";
import type { Layers } from "../parts/layers";
import { PRESS_DUR } from "../parts/press";
import { RECORD } from "../script";
import { makeLayers } from "./_layer";
import { CAM_REPORT, ReportView } from "./_report";

const N = 9; // 바뀌는 칸 8 + 기준일 칸 1
const tl = new Timeline()
  .cap(RECORD.press)
  .act("btn", 0.3)
  .wait(DUR.beforePress)
  .act("press", PRESS_DUR)
  .act("settle", DUR.settle + (N - 1) * DUR.step)
  .wait(0.4)
  .cap(RECORD.carbon)
  .act("toLayer", DUR.fade)
  .wait(0.3)
  .act("stamp", DUR.stamp)
  .act("rev", DUR.settle)
  .wait(1.6) // 버전 줄이 내려앉은 뒤 머묾(다음 장면으로 넘어가기 전 여유, 사용자 12/7)
  .end(0.4);

let ly: Layers, rep: ReportView, lyRoot: HTMLElement, repRoot: HTMLElement;

export const record: Scene = {
  id: "04",
  name: "기록에 남음",
  enter: "cut",
  tl,
  mount(root) {
    repRoot = document.createElement("div"); repRoot.className = "scene";
    lyRoot = document.createElement("div"); lyRoot.className = "scene";
    root.append(repRoot, lyRoot);
    rep = new ReportView(repRoot);
    ly = makeLayers(lyRoot, 2.4); // 이름표 아래 버전 줄 두 줄이 화면 아래 여백 안에 들게
  },
  render(t) {
    const done = t >= tl.stop("settle");
    rep.render({
      cam: CAM_REPORT,
      warn: !done,
      marks: done ? 0 : 1,
      applied: done,
      btn: { show: IN(tl.p("btn", t)) * (1 - tl.p("toLayer", t)), press: tl.p("press", t) },
      tile: (i) => {
        const b = tl.start("settle") + i * DUR.step;
        const p = clamp((t - b) / DUR.settle);
        return { on: true, z: 1 - DOWN(p), ink: p > 0.66, hit: pulse(clamp((t - b - DUR.settle * 0.8) / 0.55)) };
      },
    });

    const x = tl.p("toLayer", t);
    repRoot.style.opacity = String(1 - x);
    lyRoot.style.opacity = String(x);
    lyRoot.style.display = x > 0 ? "" : "none";
    if (x > 0) {
      const st = tl.p("stamp", t);
      ly.render({
        carbon: 1, docs: [1, 1], pins: [1, 1], band: 1,
        day: DEC,
        oldDay: st > 0.3 ? NOV : undefined,
        isNew: 1 - st,
        stamp: st,
        tile: () => ({ on: true, z: 0, ink: true, hit: 0 }),
        revs: { show: x, next: tl.p("rev", t), lines: [["버전 1", NOV], ["버전 2", DEC]] },
      });
    }
  },
};
