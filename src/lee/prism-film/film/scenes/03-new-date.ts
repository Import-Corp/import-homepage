// 03 새 기준일: 12월 31일 파일이 들어와 기준일이 바뀌고(NEW), 범위가 확인 필요로, 바뀌는 칸만 떠오른다.
// 뒤에는 문서 화면으로 넘어가 같은 떠 있음을 칸 크기로 보인다.
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { DUR, IN, UP, clamp } from "../core/time";
import { DEC, FILE_DEC, NOV } from "../data";
import type { Layers } from "../parts/layers";
import { NEWDATE } from "../script";
import { makeLayers, tileOrder } from "./_layer";
import { CAM_REPORT, ReportView } from "./_report";

const ROWS = 8;
const tl = new Timeline()
  .cap(NEWDATE.arrive)
  .act("file", 1.0)
  .act("merge", 0.4)
  .act("arrive", 0.6)
  .act("warn", 0.3)
  .cap(NEWDATE.lift)
  .act("lift", DUR.lift + (ROWS - 1) * DUR.step)
  .wait(DUR.dwell)
  .cap(NEWDATE.sheet)
  .act("toSheet", DUR.fade)
  .wait(DUR.dwell + 0.4)
  .end(0.2);

let ly: Layers, rep: ReportView, lyRoot: HTMLElement, repRoot: HTMLElement;

/** 층 그림 칸 하나: 행 차례로 떠오름 */
function layerTile(t: number, doc: number, i: number) {
  const a = tl.start("lift") + tileOrder(doc, i) * DUR.step;
  const on = t >= a;
  return { on, z: on ? UP(clamp((t - a) / DUR.lift)) : 0, ink: false, hit: 0 };
}

export const newDate: Scene = {
  id: "03",
  name: "새 날짜",
  enter: "cut",
  tl,
  mount(root) {
    lyRoot = document.createElement("div"); lyRoot.className = "scene";
    repRoot = document.createElement("div"); repRoot.className = "scene";
    root.append(lyRoot, repRoot);
    ly = makeLayers(lyRoot);
    rep = new ReportView(repRoot);
  },
  render(t) {
    const arrived = tl.on("arrive", t) && tl.p("arrive", t) > 0.5;
    ly.render({
      carbon: 1, docs: [1, 1], pins: [1, 1], band: 1,
      file: { p: tl.p("file", t), fade: tl.p("merge", t), name: FILE_DEC },
      day: arrived ? DEC : NOV,
      isNew: IN(tl.p("arrive", t)),
      isNewPop: tl.p("arrive", t),
      rowFlash: tl.p("arrive", t),
      warn: tl.p("warn", t) > 0,
      tile: (d, i) => layerTile(t, d, i),
    });

    // 문서 화면으로(200ms 겹쳐 사라짐). 떠 있음은 그대로 이어진다
    const x = tl.p("toSheet", t);
    lyRoot.style.opacity = String(1 - x);
    repRoot.style.opacity = String(x);
    repRoot.style.display = x > 0 ? "" : "none";
    if (x > 0) {
      rep.render({
        cam: CAM_REPORT,
        warn: true, marks: 1,
        tile: () => ({ z: 1, ink: false, hit: 0, on: true }),
      });
    }
  },
};
