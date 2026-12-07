// 다시 그린 시트 조각(media.md 「다시 그린 장면」). 제품 크기(논리 px)로 그리고 카메라 배율로 키운다.
// 시트 칸 서식은 연습 파일 그대로, 제품이 얹는 것(범위 선 · 라벨 · 조각 · 표시)만 토큰으로.

import type { V } from "../data";
import { icon, type IconName } from "./icon";

export const ROW_H = 24, COLHDR_H = 22, ROWNUM_W = 36;
export const STRIP_H = 28; // 개념 줄 한 줄 높이(HeaderDefine)

export interface Box { x: number; y: number; w: number; h: number }
export interface Cam { x: number; y: number; s: number }

const fmt = (v: V) => (v === null ? "" : typeof v === "number" ? v.toLocaleString("ko-KR") : v);

export class Sheet {
  readonly el: HTMLElement; // 카메라가 움직이는 겉(논리 좌표 0,0 = 시트 종이 왼쪽 위)
  readonly paper: HTMLElement;
  readonly layer: HTMLElement; // 칸 위에 얹는 것(종이 좌표)
  readonly label: HTMLElement; // 시트 위 이름표(평면 글)
  private cells: HTMLElement[][] = [];
  private nums: HTMLElement[] = [];
  private rowEls: HTMLElement[] = [];
  private lefts: number[] = [];
  private strip = { after: -1, h: 0 };
  readonly w: number;

  constructor(private data: V[][], readonly widths: number[], opt: { name: string; numCols?: number[]; boldRows?: number[]; titleRow?: number }) {
    this.el = document.createElement("div");
    this.el.className = "sh";
    this.label = document.createElement("div");
    this.label.className = "sh-name";
    this.label.append(icon("FileSpreadsheet", 14), document.createTextNode(opt.name));
    this.paper = document.createElement("div");
    this.paper.className = "sh-paper";
    this.el.append(this.label, this.paper);

    let x = ROWNUM_W;
    for (const w of widths) { this.lefts.push(x); x += w; }
    this.w = x;
    this.paper.style.width = `${x}px`;

    // 열 머리(A B C …)
    const ch = document.createElement("div");
    ch.className = "sh-colhdr";
    ch.style.height = `${COLHDR_H}px`;
    widths.forEach((w, c) => {
      const d = document.createElement("div");
      d.className = "sh-ch";
      Object.assign(d.style, { left: `${this.lefts[c]}px`, width: `${w}px` });
      d.textContent = String.fromCharCode(65 + c);
      ch.appendChild(d);
    });
    this.paper.appendChild(ch);

    data.forEach((row, r) => {
      const re = document.createElement("div");
      re.className = "sh-row";
      re.style.height = `${ROW_H}px`;
      const n = document.createElement("div");
      n.className = "sh-num";
      n.textContent = String(r + 1);
      re.appendChild(n);
      this.nums.push(n);
      const cr: HTMLElement[] = [];
      widths.forEach((w, c) => {
        const d = document.createElement("div");
        d.className = "sh-c";
        if (opt.numCols?.includes(c) && typeof row[c] === "number") d.classList.add("num");
        if (opt.boldRows?.includes(r)) d.classList.add("b");
        if (r === opt.titleRow) d.classList.add("title");
        Object.assign(d.style, { left: `${this.lefts[c]}px`, width: `${w}px` });
        d.textContent = fmt(row[c] ?? null);
        re.appendChild(d);
        cr.push(d);
      });
      this.cells.push(cr);
      this.rowEls.push(re);
      this.paper.appendChild(re);
    });

    this.layer = document.createElement("div");
    this.layer.className = "sh-layer";
    this.paper.appendChild(this.layer);
    this.layout();
  }

  get h() { return COLHDR_H + this.data.length * ROW_H + (this.strip.after >= 0 ? this.strip.h : 0); }

  /** r 행 위쪽 y(종이 좌표). 개념 줄이 열려 있으면 그 아래 행은 내려간다 */
  rowTop(r: number) {
    return COLHDR_H + r * ROW_H + (this.strip.after >= 0 && r > this.strip.after ? this.strip.h : 0);
  }
  /** 칸 r0,c0 ~ r1,c1 의 상자 */
  box(r0: number, c0: number, r1 = r0, c1 = c0): Box {
    const x = this.lefts[c0], y = this.rowTop(r0);
    return { x, y, w: this.lefts[c1] + this.widths[c1] - x, h: this.rowTop(r1) + ROW_H - y };
  }
  /** 개념 줄 자리(r 행 바로 아래) */
  stripBox(): Box { return { x: 0, y: this.rowTop(this.strip.after) + ROW_H, w: this.w, h: this.strip.h }; }
  /** 열 c 의 왼쪽 · 폭 */
  col(c: number) { return { x: this.lefts[c], w: this.widths[c] }; }

  cell(r: number, c: number) { return this.cells[r][c]; }
  rowNum(r: number) { return this.nums[r]; }
  set(r: number, c: number, v: V) { this.cells[r][c].textContent = fmt(v); }

  /** 개념 줄을 r 행 아래에 높이 h 로 연다(0 이면 닫힘) */
  setStrip(after: number, h: number) {
    if (this.strip.after === after && this.strip.h === h) return;
    this.strip = { after, h };
    this.layout();
  }
  private layout() {
    this.rowEls.forEach((re, r) => { re.style.top = `${this.rowTop(r)}px`; });
    this.paper.style.height = `${this.h}px`;
  }

  /** 카메라: 종이 좌표 (x,y) 를 무대 (ax,ay) 에 배율 s 로 */
  camera(c: Cam, ax = 960, ay = 640) {
    this.el.style.transform = `translate(${ax - c.x * c.s}px, ${ay - c.y * c.s}px) scale(${c.s})`;
  }
}

/** 칸 위 상자 하나를 놓는다 */
export function place(el: HTMLElement, b: Box, pad = 0) {
  Object.assign(el.style, { left: `${b.x - pad}px`, top: `${b.y - pad}px`, width: `${b.w + pad * 2}px`, height: `${b.h + pad * 2}px` });
}

export function div(cls: string, parent?: HTMLElement, text?: string) {
  const d = document.createElement("div");
  d.className = cls;
  if (text !== undefined) d.textContent = text;
  parent?.appendChild(d);
  return d;
}

/** 범위 라벨(RangeLabel): 유리 라벨, 갈래는 evid(채움) · warn(업데이트) */
export function rangeLabel(parent: HTMLElement) {
  const el = div("rl", parent);
  const ic = icon("Layers", 12);
  const name = document.createElement("span");
  const newb = div("rl-new", undefined, "NEW");
  el.append(ic, name, newb);
  return {
    el,
    set(kind: "evid" | "warn" | "float", text: string, isNew = false) {
      el.className = `rl rl-${kind}`;
      name.textContent = text;
      newb.style.display = isNew ? "" : "none";
    },
  };
}

/** 칸 안 떠 있는 조각(LiftValue · SettleValue): 칸 안쪽 3px 여백 안의 흰 조각, 새 값은 evid-ghost 기울임 */
export function tile(parent: HTMLElement) {
  const el = div("tile", parent);
  const v = div("tile-v", el);
  const hit = div("tile-hit", parent);
  return { el, v, hit };
}

/** 개념 줄 칸(HeaderDefine): 왼쪽 역할 아이콘, 가운데 이름, 오른쪽 끝 한 자리 */
export function conceptCell(parent: HTMLElement, role: IconName, roleCls: string, name: string, right: string) {
  const el = div("cc", parent);
  el.append(icon(role, 14, roleCls));
  div("cc-n", el, name);
  div("cc-r", el, right);
  return el;
}
