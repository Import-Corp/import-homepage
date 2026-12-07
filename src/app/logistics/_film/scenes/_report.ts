// 03 · 04 · 05 장면이 함께 쓰는 문서 화면: 누리상사 「창고 재고 보고」 시트.
// 새 기준일이 오면 바뀌는 칸 위에 새 값 조각이 떠 있고(LiftValue), 맞추면 내려앉는다(SettleValue).
import { DEC, NOV, REPORT_ASOF, REPORT_HEADER_ROW as HR, changedCells, reportSheet } from "../data";
import { pressButton } from "../parts/press";
import { Sheet, div, place, rangeLabel, tile, type Cam } from "../parts/sheet";
import { EASY, UI } from "../script";
import { lerp } from "../core/time";

export interface TileState { z: number; ink: boolean; hit: number; on: boolean }

export interface ReportFrame {
  cam: Cam;
  /** 바뀌는 칸 조각 i 의 모습 */
  tile?: (i: number) => TileState;
  /** 확인 필요(범위 warn 점선, 라벨 「업데이트 N」 + NEW) */
  warn?: boolean;
  /** 바뀐 칸 표시(아래 구석 세모, 행 번호) 0~1 */
  marks?: number;
  /** 새 값이 칸의 잉크가 되었는가 */
  applied?: boolean;
  /** 고른 칸 */
  pick?: { r: number; c: number } | null;
  /** 단추: 나타남 0~1, 누름 0~1 */
  btn?: { show: number; press: number };
}

export class ReportView {
  readonly sh: Sheet;
  readonly changes = [...changedCells(), { r: REPORT_ASOF.r, c: REPORT_ASOF.c, from: NOV, to: DEC }] as { r: number; c: number; from: number | string; to: number | string }[];
  private tiles: ReturnType<typeof tile>[];
  private tris: HTMLElement[];
  private rng: HTMLElement;
  private label: ReturnType<typeof rangeLabel>;
  private pick: HTMLElement;
  private btn: ReturnType<typeof pressButton>;
  private btnWrap: HTMLElement;
  private dec = reportSheet("dec");
  private nov = reportSheet("nov");

  constructor(root: HTMLElement) {
    this.sh = new Sheet(this.nov, [84, 120, 84, 84, 90, 84], { name: "창고 재고 보고.xlsx", numCols: [2, 3, 4, 5], boldRows: [HR], titleRow: 0 });
    root.appendChild(this.sh.el);
    const L = this.sh.layer;
    this.rng = div("mk-rng", L);
    this.tris = this.changes.map(() => div("mk-tri", L));
    this.tiles = this.changes.map((c) => { const t = tile(L); t.v.textContent = typeof c.to === "number" ? c.to.toLocaleString("ko-KR") : c.to; return t; });
    this.pick = div("mk-pick", L);
    this.label = rangeLabel(L);
    this.btnWrap = div("", this.sh.el);
    this.btnWrap.style.position = "absolute";
    this.btn = pressButton(this.btnWrap, UI.align, UI.aligned);
  }

  render(f: ReportFrame) {
    const sh = this.sh;
    sh.camera(f.cam);
    // 값: 맞추기 전은 11월, 맞춘 뒤는 12월
    const src = f.applied ? this.dec : this.nov;
    src.forEach((row, r) => row.forEach((v, c) => sh.set(r, c, v)));

    const rb = sh.box(HR, 0, HR + 8, 5);
    place(this.rng, rb);
    this.rng.classList.toggle("warn", !!f.warn);
    const n = this.changes.length;
    this.label.set(f.warn ? "warn" : "evid", f.warn ? EASY.updated(n) : "재고 현황", !!f.warn);
    Object.assign(this.label.el.style, { right: `${sh.w - (rb.x + rb.w) + 4}px`, top: `${rb.y - 28}px` });

    const marks = f.marks ?? 0;
    for (let r = 0; r < src.length; r++) sh.rowNum(r).classList.toggle("evid", marks > 0.5 && this.changes.some((c) => c.r === r));
    this.changes.forEach((c, i) => {
      const b = sh.box(c.r, c.c);
      const tri = this.tris[i];
      const isNum = typeof c.to === "number";
      // 수는 오른쪽 아래, 글은 왼쪽 아래(CellMarks 「바뀐 값 표시」)
      Object.assign(tri.style, { left: isNum ? `${b.x + b.w - 10}px` : `${b.x}px`, top: `${b.y + b.h - 10}px`, opacity: String(marks),
        borderWidth: isNum ? "0 0 10px 10px" : "10px 0 0 10px", borderColor: isNum ? "transparent transparent var(--evid) transparent" : "transparent transparent transparent var(--evid)" });
      const s = f.tile?.(i) ?? { z: 0, ink: false, hit: 0, on: false };
      const tl = this.tiles[i];
      place(tl.el, b, -3);
      tl.el.style.justifyContent = isNum ? "flex-end" : "flex-start";
      tl.el.style.visibility = s.on && !f.applied ? "visible" : "hidden";
      tl.el.style.transform = `translateY(${lerp(0, -2, s.z)}px)`;
      tl.el.style.boxShadow = s.z > 0.05 ? "var(--sh-seam), var(--sh-cell)" : "none";
      tl.el.classList.toggle("ink", s.ink);
      place(tl.hit, b);
      tl.hit.style.opacity = s.hit.toFixed(2);
    });

    if (f.pick) { place(this.pick, sh.box(f.pick.r, f.pick.c)); this.pick.style.display = ""; }
    else this.pick.style.display = "none";

    // 시트 위 빈 칸(C1:D2) 위에 뜬다 — 자막 칸에 들어가지 않게
    Object.assign(this.btnWrap.style, { left: `${sh.col(2).x}px`, top: "20px", opacity: String(f.btn?.show ?? 0) });
    this.btn.render(f.btn?.press ?? 0);
  }
}

/** 기본 카메라: 시트 전체 */
export const CAM_REPORT: Cam = { x: 291, y: 150, s: 2.4 };
