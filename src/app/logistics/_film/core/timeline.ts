// 장면 안의 시간표. 장면은 「자막 → 움직임 → 머묾」을 차례로 적고, render(t) 에서 이름으로 진행도를 읽는다.
// 움직임은 기본이 차례(한 번에 하나, media.md). 같이 움직여야 하면 { with: "이름" }.
// 자막은 다음 자막이 오기 전에 읽는 시간만큼 머물도록 시간표가 스스로 늘어난다 — 글을 고치면 길이도 따라 바뀐다.

import { clamp, readTime } from "./time";
import voices from "../narration/voices.json";

/** 나레이션 한 줄이 끝나고 다음 자막 · 다음 말로 넘어가기 전 쉼(초) */
const VOICE_GAP = 0.3;

/** 나레이션 길이(초): narration/voices.json(make.ts 가 씀)에 있으면 그 값, 없으면 글자 수로 어림(한 음절 0.19초) */
export function voiceSec(text: string): number {
  const got = (voices.clips as Record<string, { sec: number }>)[text];
  if (got) return got.sec;
  const n = text.replace(/[^가-힣0-9A-Za-z]/g, "").length;
  return 0.4 + n * 0.19;
}

export interface Cap {
  /** 자막 제목(한 줄) */
  t: string;
  /** 둘째 줄(한 줄) */
  s?: string;
  /** 나레이션(자막이 뜰 때 함께 말함). 자막보다 짧게 쓴다(메시지.md 7번) */
  say?: string;
}

interface Mark { a: number; d: number }

export class Timeline {
  private now = 0;
  private marks = new Map<string, Mark>();
  private lastCapAt = -1;
  private lastCap: Cap | null = null;
  readonly caps: { at: number; cap: Cap }[] = [];
  /** 나레이션: 시작 시각, 글, 길이 */
  readonly says: { at: number; text: string; sec: number }[] = [];
  private voiceEnd = 0;
  duration = 0;

  /** 자막을 바꾼다. 앞 자막이 읽는 시간을 못 채웠으면 그만큼 기다린 뒤 바꾼다 */
  cap(c: Cap): this {
    this.padCap();
    this.caps.push({ at: this.now, cap: c });
    this.lastCapAt = this.now;
    this.lastCap = c;
    if (c.say) this.say(c.say);
    return this;
  }

  /** 나레이션을 지금 시작한다(자막 없이 말만 — 처음 · 끝 장면). 앞 말이 끝나기 전이면 끝난 뒤로 */
  say(text: string): this {
    this.padVoice();
    const sec = voiceSec(text);
    this.says.push({ at: this.now, text, sec });
    this.voiceEnd = this.now + sec;
    return this;
  }

  /** 자막을 내린다(끝 장면 앞 등) */
  capOff(): this {
    this.padCap();
    this.caps.push({ at: this.now, cap: { t: "" } });
    this.lastCap = null;
    return this;
  }

  /** 이름 붙인 움직임. 기본은 앞 움직임이 끝난 뒤 */
  act(name: string, dur: number, opt: { with?: string; after?: string; delay?: number } = {}): this {
    if (this.marks.has(name)) throw new Error(`시간표: 같은 이름이 둘 — ${name}`);
    let a = this.now;
    if (opt.with) a = this.need(opt.with).a;
    if (opt.after) { const m = this.need(opt.after); a = m.a + m.d; }
    a += opt.delay ?? 0;
    this.marks.set(name, { a, d: dur });
    this.now = Math.max(this.now, a + dur);
    return this;
  }

  /** 아무것도 움직이지 않고 머문다 */
  wait(s: number): this { this.now += s; return this; }

  /** 시간표를 닫는다. 마지막 자막도 읽는 시간을 채운다 */
  end(pad = 0.6): this {
    this.padCap();
    this.now += pad;
    this.duration = this.now;
    return this;
  }

  /** 움직임 진행도 0~1 */
  p(name: string, t: number): number {
    const m = this.need(name);
    if (m.d <= 0) return t >= m.a ? 1 : 0;
    return clamp((t - m.a) / m.d);
  }
  /** 차례로 움직이는 i 번째(칸 차례 step 초) 진행도. 전체 길이는 act 에서 dur + step*(n-1) 로 잡는다 */
  pi(name: string, t: number, i: number, one: number, step: number): number {
    const m = this.need(name);
    return clamp((t - m.a - i * step) / one);
  }
  /** 시작했는가 */
  on(name: string, t: number): boolean { return t >= this.need(name).a; }
  /** 시작 시각 · 끝 시각 */
  start(name: string): number { return this.need(name).a; }
  stop(name: string): number { const m = this.need(name); return m.a + m.d; }

  /** t 에 보이는 자막 */
  capAt(t: number): { cap: Cap; at: number } | null {
    let hit: { at: number; cap: Cap } | null = null;
    for (const c of this.caps) if (t >= c.at) hit = c;
    return hit && hit.cap.t ? hit : null;
  }

  private padVoice() {
    if (this.voiceEnd > 0 && this.now < this.voiceEnd + VOICE_GAP) this.now = this.voiceEnd + VOICE_GAP;
  }
  /** 다음 자막 · 끝 전에: 앞 자막의 읽는 시간과 앞 나레이션이 끝날 때까지 기다린다 */
  private padCap() {
    this.padVoice();
    if (!this.lastCap) return;
    const need = readTime(this.lastCap.t, this.lastCap.s);
    if (this.now - this.lastCapAt < need) this.now = this.lastCapAt + need;
  }
  private need(name: string): Mark {
    const m = this.marks.get(name);
    if (!m) throw new Error(`시간표: 없는 이름 — ${name}`);
    return m;
  }
}
