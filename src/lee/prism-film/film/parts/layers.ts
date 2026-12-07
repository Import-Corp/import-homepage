// 층 그림(LayerDiagram)을 어두운 판에 — design-system/components/LayerDiagram/preview.html 을 옮겨 상태로 그리게 했다.
// 문서(흰 종이)들이 아래 회사 데이터셋(먹지)을 가리키고, 새 기준일이 오면 바뀌는 칸만 떠올랐다가 내려앉아 먹지에 찍힌다.
// 각도 · 크기는 견본과 같은 640x360 논리 화면, 무대에서 배율로 키운다.

import { icon } from "./icon";
import { DOWN, IN, UP, clamp, lerp, pulse } from "../core/time";

const GAP = 90, CW = 33, RH = 19, GX = 8, GY = 8, LIFT = 14;

export interface DocSpec {
  name: string;
  x: number; y: number;
  /** 채운 범위: 행 r0~r1, 열 c0~c1(격자 칸 번호, 0 행은 머리) */
  rng: [number, number, number, number];
  /** 바뀌는 칸 [행, 열] — 차례대로 떠오른다 */
  ch: [number, number][];
}

/** 매 프레임 넘기는 모습. 빠진 값은 「없음 · 0」 */
export interface LayerFrame {
  carbon: number; // 먹지 나타남 0~1
  docs: number[]; // 문서마다 내려와 놓임 0~1
  pins: number[]; // 가리킴 선 그려짐 0~1
  warn?: boolean; // 범위 · 선이 확인 필요(warn 점선)
  rowFlash?: number; // 쓰이는 먹지 행이 밝아짐 0~1(한 번)
  stamp?: number; // 먹지 띠 자국이 짙어짐 0~1(한 번)
  band?: number; // 함께 쓰는 띠가 드러남 0~1
  tile?: (doc: number, i: number) => { z: number; ink: boolean; hit: number; on: boolean };
  day: string;
  oldDay?: string; // 옛 기준일(지운 줄로 곁에)
  isNew?: number; // NEW 표지 0~1
  isNewPop?: number; // NEW 가 붙는 진행 0~1
  file?: { p: number; fade: number; name: string }; // 들어오는 파일 카드
  revs?: { show: number; next: number; lines: [string, string][] }; // 버전 줄(새 꼴)
}

export class Layers {
  readonly el: HTMLElement;
  private stk: HTMLElement;
  private carbon: HTMLElement;
  private band: HTMLElement;
  private rows: HTMLElement[] = [];
  private usedRows: number[] = [];
  private docEls: HTMLElement[] = [];
  private rngs: HTMLElement[] = [];
  private pinEls: HTMLElement[] = [];
  private tiles: { t: HTMLElement; sh: HTMLElement; h: HTMLElement }[][] = [];
  private docLabels: HTMLElement[] = [];
  private dbLabel: HTMLElement;
  private dayEl: HTMLElement;
  private oldEl: HTMLElement;
  private newEl: HTMLElement;
  private fileEl: HTMLElement;
  private fileName: HTMLElement;
  private revEl: HTMLElement;
  /** 기울인 면의 네 모서리 표(0 크기). 이름표가 실제 면 모양을 피하도록 잰다 */
  private corners = new Map<HTMLElement, HTMLElement[]>();

  constructor(docs: DocSpec[], dataset: string) {
    this.el = document.createElement("div");
    this.el.className = "ly";
    this.el.innerHTML = `<div class="ly-scene"><div class="ly-stk"><div class="ly-cast"></div><div class="ly-carbon"></div></div></div>`;
    this.stk = this.el.querySelector(".ly-stk")!;
    this.carbon = this.el.querySelector(".ly-carbon")!;

    // 먹지: 데이터 행 자국, 문서들이 함께 가리키는 띠
    for (let k = 0; k < 9; k++) {
      const i = document.createElement("i");
      i.style.top = `${16 + k * 25}px`;
      this.carbon.appendChild(i);
      this.rows.push(i);
    }
    const pinY = Math.max(...docs.map((d) => d.y + GY + (d.rng[1] + 1) * RH));
    this.band = document.createElement("div");
    this.band.className = "ly-band";
    this.band.style.top = `${pinY - 18}px`;
    this.band.style.height = "36px";
    this.carbon.appendChild(this.band);
    this.usedRows = this.rows.map((_, k) => k).filter((k) => { const y = 16 + k * 25 + 4; return y >= pinY - 18 && y <= pinY + 18; });

    docs.forEach((d) => {
      const doc = document.createElement("div");
      doc.className = "ly-doc";
      doc.innerHTML = `<div class="ly-dcast"></div><div class="ly-grid"><div class="ly-hd"></div></div>`;
      Object.assign(doc.style, { left: `${d.x}px`, top: `${d.y}px` });
      this.stk.appendChild(doc);
      this.docEls.push(doc);
      const g = doc.querySelector<HTMLElement>(".ly-grid")!;
      // 값 자리(짧은 획)
      for (let r = 1; r < 9; r++) for (let c = 0; c < 4; c++) {
        if ((r * 7 + c * 3) % 5 === 0) continue;
        const v = document.createElement("div");
        v.className = "ly-v";
        Object.assign(v.style, { left: `${c * CW + 7}px`, top: `${r * RH + 8}px`, width: `${12 + ((r + c) % 3) * 5}px` });
        g.appendChild(v);
      }
      const [r0, r1, c0, c1] = d.rng;
      const rg = document.createElement("div");
      rg.className = "ly-rng";
      Object.assign(rg.style, { left: `${c0 * CW - 1}px`, top: `${r0 * RH - 1}px`, width: `${(c1 - c0 + 1) * CW + 2}px`, height: `${(r1 - r0 + 1) * RH + 2}px` });
      g.appendChild(rg);
      this.rngs.push(rg);
      const ts = d.ch.map(([r, c]) => {
        const sh = document.createElement("div"); sh.className = "ly-tsh";
        const t = document.createElement("div"); t.className = "ly-tile"; t.innerHTML = "<b></b>";
        const h = document.createElement("div"); h.className = "ly-hit";
        for (const e of [sh, t, h]) { e.style.left = `${c * CW}px`; e.style.top = `${r * RH}px`; g.appendChild(e); }
        return { t, sh, h };
      });
      this.tiles.push(ts);
      const pn = document.createElement("div");
      pn.className = "ly-pin";
      Object.assign(pn.style, { left: `${d.x + GX + c0 * CW}px`, top: `${d.y + GY + (r1 + 1) * RH}px` });
      this.stk.appendChild(pn);
      this.pinEls.push(pn);

      const lb = document.createElement("div");
      lb.className = "ly-lb";
      lb.append(icon("FileSpreadsheet", 14, "doc"), document.createTextNode(d.name));
      this.el.appendChild(lb);
      this.docLabels.push(lb);
    });

    this.dbLabel = document.createElement("div");
    this.dbLabel.className = "ly-lb";
    this.dayEl = document.createElement("span");
    this.oldEl = document.createElement("span");
    this.oldEl.className = "ly-old";
    const day = document.createElement("span");
    day.className = "ly-day";
    day.append(icon("CalendarClock", 14), this.oldEl, this.dayEl);
    this.newEl = document.createElement("span");
    this.newEl.className = "ly-newb";
    this.newEl.textContent = "NEW";
    this.dbLabel.append(icon("Database", 14, "db"), document.createTextNode(dataset), day, this.newEl);
    this.el.appendChild(this.dbLabel);

    this.fileEl = document.createElement("div");
    this.fileEl.className = "ly-file";
    this.fileName = document.createElement("span");
    this.fileEl.append(icon("FileSpreadsheet", 14), this.fileName);
    this.el.appendChild(this.fileEl);

    this.revEl = document.createElement("div");
    this.revEl.className = "ly-revs";
    this.el.appendChild(this.revEl);

    for (const e of [this.carbon, ...this.docEls]) {
      this.corners.set(e, ["0,0", "100%,0", "100%,100%", "0,100%"].map((xy) => {
        const [x, y] = xy.split(",");
        const b = document.createElement("b");
        b.className = "ly-pt";
        Object.assign(b.style, { position: "absolute", left: x === "0" ? "0" : x, top: y === "0" ? "0" : y, width: "0", height: "0" });
        e.appendChild(b);
        return b;
      }));
    }
  }

  /** 이름표 자리 고르기: 처음 자리에서 dir(위 -1, 아래 +1)로 옮기며, 보이는 면(먹지, 떠 있는 문서)과 여백 M 이상 떨어진 첫 자리 */
  private clear(lb: HTMLElement, x: number, y: number, dir: 1 | -1, polys: P[][]) {
    const w = lb.offsetWidth, h = lb.offsetHeight;
    let top = y;
    for (let i = 0; i < 120 && polys.some((q) => hits({ l: x - M, t: top - M, r: x + w + M, b: top + h + M }, q)); i++) top += dir * 2;
    lb.style.left = `${x}px`;
    lb.style.top = `${top}px`;
    return { l: x, t: top, r: x + w, b: top + h };
  }

  /** 무대에 놓기: 640x360 논리 화면을 배율 z 로, 왼쪽 위 (x,y) */
  at(x: number, y: number, z: number) {
    this.el.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
  }

  render(f: LayerFrame) {
    this.carbon.style.opacity = String(f.carbon);
    (this.el.querySelector(".ly-cast") as HTMLElement).style.opacity = String(f.carbon);

    this.docEls.forEach((d, k) => {
      const p = f.docs[k] ?? 0;
      d.style.opacity = String(clamp(p * 3));
      d.style.transform = `translateZ(${lerp(GAP + 160, GAP, DOWN(p))}px)`;
      const up = !!f.warn;
      this.rngs[k].classList.toggle("up", up);
      const pin = this.pinEls[k];
      pin.classList.toggle("up", up);
      const pp = f.pins[k] ?? 0;
      pin.style.opacity = pp > 0 ? "1" : "0";
      pin.style.transform = `translateZ(${GAP}px) rotateX(-90deg) scaleY(${IN(pp)})`;
      this.tiles[k].forEach((o, i) => {
        const s = f.tile?.(k, i) ?? { z: 0, ink: false, hit: 0, on: false };
        const z = LIFT * s.z;
        o.t.style.visibility = s.on ? "visible" : "hidden";
        o.t.style.transform = `translateZ(${z.toFixed(2)}px)`;
        o.t.classList.toggle("ink", s.ink);
        const q = Math.max(0, s.z);
        o.sh.style.opacity = s.on ? (q * 0.9).toFixed(2) : "0";
        o.sh.style.filter = `blur(${(1 + q * 5).toFixed(1)}px)`;
        o.sh.style.transform = `translate(${(q * 3).toFixed(1)}px, ${(q * 4).toFixed(1)}px)`;
        o.h.style.opacity = s.hit.toFixed(2);
      });
    });

    this.rows.forEach((r, k) => {
      const used = this.usedRows.includes(k);
      r.style.opacity = String(0.32 + (used ? pulse(f.rowFlash ?? 0) * 0.6 + pulse(f.stamp ?? 0) * 0.68 : 0));
    });
    this.band.style.opacity = String(0.55 * (f.band ?? 1) + pulse(f.stamp ?? 0) * 0.45);

    this.dayEl.textContent = f.day;
    this.oldEl.textContent = f.oldDay ?? "";
    this.oldEl.style.display = f.oldDay ? "" : "none";
    this.newEl.style.opacity = String(f.isNew ?? 0);
    this.newEl.style.transform = `scale(${lerp(1.6, 1, DOWN(f.isNewPop ?? 1))})`;

    // 이름표는 3D 자리를 재서 평면 글로 붙인다(기울인 면에 글을 쓰지 않는다)
    const root = this.el.getBoundingClientRect();
    const z = root.width / 640 || 1;
    const rel = (r: DOMRect) => ({ l: (r.left - root.left) / z, t: (r.top - root.top) / z, r: (r.right - root.left) / z, b: (r.bottom - root.top) / z });
    const poly = (e: HTMLElement): P[] => this.corners.get(e)!.map((b) => { const q = rel(b.getBoundingClientRect()); return { x: q.l, y: q.t }; });
    const polys = [this.carbon, ...this.docEls.filter((_, k) => (f.docs[k] ?? 0) > 0)].map(poly);
    this.docEls.forEach((d, k) => {
      const r = rel(d.getBoundingClientRect());
      const lb = this.docLabels[k];
      this.clear(lb, r.l - 30, r.t - 10, -1, polys);
      // 이름표는 문서가 거의 자리에 왔을 때 나온다(내려오는 중에 위 자막 칸으로 새지 않게)
      lb.style.opacity = String(clamp(((f.docs[k] ?? 0) - 0.6) * 2.5));
    });
    const c = rel(this.carbon.getBoundingClientRect());
    const db = this.clear(this.dbLabel, c.r - this.dbLabel.offsetWidth + 8, c.b - 30, 1, polys);
    this.dbLabel.style.opacity = String(f.carbon);

    // 들어오는 파일: 위 오른쪽에서 옮겨져(sh-2) 먹지 이름표 쪽으로 가서 녹아든다
    if (f.file && f.file.p > 0 && f.file.fade < 1) {
      this.fileEl.style.display = "";
      this.fileName.textContent = f.file.name;
      // 떠 있는 문서 아래 빈 자리(오른쪽)에서 나타나 이름표 쪽으로 간다(문서 위를 스치지 않게)
      const x = lerp(470, c.r - 150, IN(f.file.p)), y = lerp(145, c.b - 70, IN(f.file.p));
      this.fileEl.style.transform = `translate(${x}px, ${y}px) scale(${lerp(1, 0.85, f.file.fade)})`;
      this.fileEl.style.opacity = String(clamp(f.file.p * 4) * (1 - f.file.fade));
    } else this.fileEl.style.display = "none";

    // 버전 줄: 먹지 이름표 아래. 새 줄은 위에서 내려앉는다(새 꼴 — 대본.md)
    if (f.revs && f.revs.show > 0) {
      this.revEl.style.display = "";
      if (this.revEl.childElementCount !== f.revs.lines.length) {
        this.revEl.innerHTML = "";
        for (const [a, b] of f.revs.lines) {
          const l = document.createElement("div");
          l.className = "ly-rev";
          l.innerHTML = `<b></b><span></span>`;
          l.querySelector("b")!.textContent = a;
          l.querySelector("span")!.textContent = b;
          this.revEl.appendChild(l);
        }
      }
      this.clear(this.revEl, c.r - 150, db.b + 4, 1, polys);
      this.revEl.style.opacity = String(f.revs.show);
      const last = this.revEl.lastElementChild as HTMLElement | null;
      if (last && f.revs.lines.length > 1) {
        last.style.opacity = String(clamp(f.revs.next * 3));
        // 위 줄과 겹치지 않는 거리(줄 사이 6)만큼만 내려앉는다
        last.style.transform = `translateY(${lerp(-5, 0, DOWN(f.revs.next))}px)`;
      }
    } else this.revEl.style.display = "none";
  }
}

/** 칸 하나의 떠오름 · 머묾 · 내려앉음을 시각으로: a 에 떠오르기 시작, b 에 내려앉기 시작 */
export function tileAt(t: number, a: number, b: number, liftDur: number, settleDur: number) {
  const on = t >= a;
  const z = t < b ? UP(clamp((t - a) / liftDur)) : 1 - DOWN(clamp((t - b) / settleDur));
  return { on, z: on ? z : 0, ink: t >= b + settleDur * 0.66, hit: pulse(clamp((t - b - settleDur * 0.8) / 0.55)) };
}

type P = { x: number; y: number };
type R = { l: number; t: number; r: number; b: number };
/** 이름표와 면 사이 여백(논리 px) */
const M = 6;

/** 네모(화면에 바로 선 이름표)와 볼록 다각형(기울인 면이 화면에 비친 모양)이 겹치는지 */
function hits(r: R, q: P[]) {
  const inRect = (p: P) => p.x >= r.l && p.x <= r.r && p.y >= r.t && p.y <= r.b;
  const side = (a: P, b: P, p: P) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  const inPoly = (p: P) => { const s = q.map((a, i) => side(a, q[(i + 1) % q.length], p)); return s.every((v) => v >= 0) || s.every((v) => v <= 0); };
  const rc: P[] = [{ x: r.l, y: r.t }, { x: r.r, y: r.t }, { x: r.r, y: r.b }, { x: r.l, y: r.b }];
  if (q.some(inRect) || rc.some(inPoly)) return true;
  const cross = (a: P, b: P, c: P, d: P) => Math.sign(side(a, b, c)) * Math.sign(side(a, b, d)) < 0 && Math.sign(side(c, d, a)) * Math.sign(side(c, d, b)) < 0;
  return q.some((a, i) => rc.some((c, j) => cross(a, q[(i + 1) % q.length], c, rc[(j + 1) % 4])));
}
