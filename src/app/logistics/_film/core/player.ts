// 재생기: 장면들을 한 줄 시간으로 잇고, 시간 T 하나로 무대를 그린다.
// 두 꼴(opt.ui):
//   review — 검토용(docs/film 의 Vite 페이지). 장면 띠, 빠르기, 대본 판, 창 전체 단축키, 주소 ?t= · #s= 읽고 쓰기, window.__render 등.
//            키: 스페이스 재생 · 멈춤, ← → 1초(Shift 5초), [ ] 앞 · 다음 장면, , . 한 프레임.
//   simple — 홈페이지용(Next 모듈). 재생 · 멈춤, 막대, 시간, 소리만. 키는 영상에 초점이 있을 때 스페이스 · ← → 만. 주소 · window 를 건드리지 않는다.
// 굽기용(review): window.__render(T), window.__duration, window.__voices — 나중에 mp4 가 필요하면 프레임마다 이것을 부른다.
// 나레이션: 장면 시간표의 say 를 소리 파일로 튼다(재생 중에만, 같은 시각 T 에 맞춤). 파일 주소는 opt.voiceUrl(기본 narration/<파일>).
// 돌려주는 destroy() 가 재생 · 소리 · 키 · 크기 감시를 모두 멈추고 DOM 을 비운다(React 에서 화면을 떠날 때).

import type { Scene } from "./scene";
import { applyTokens } from "./tokens";
import { DUR, IN } from "./time";
import { THEME } from "./theme";
import voices from "../narration/voices.json";

const W = 1920, H = 1080, FPS = 60;

export interface PlayerOptions {
  /** 영상 전체 길이 상한(초). 넘으면 재생 막대에 빨간 글(review) */
  limit?: number;
  /** 재생 막대 꼴. 기본 review */
  ui?: "review" | "simple";
  /** 나레이션 파일(voices.json 의 file, 예: clips/edge-….mp3) → 주소 */
  voiceUrl?: (file: string) => string;
  /** 처음에 소리를 켤지. 기본 true */
  voice?: boolean;
  /** 재생 전 표지로 보일 시각(초). 재생은 0초부터. 0초가 빈 책상이라 홈페이지에서는 큰 제목이 뜬 순간을 보인다 */
  poster?: number;
}

export function startPlayer(scenes: Scene[], host: HTMLElement, opt: PlayerOptions = {}): { destroy(): void } {
  const review = (opt.ui ?? "review") === "review";
  host.innerHTML = `
    <div class="pl-main">
      <div class="pl-frame"><div class="stage" id="stage">
        <div class="cap" id="cap"><b></b><span></span></div>
      </div></div>
      ${review ? `<aside class="pl-script" id="script" hidden></aside>` : ""}
    </div>
    <div class="pl-bar${review ? "" : " simple"}">
      <button type="button" id="play" class="pl-btn" aria-label="재생">재생</button>
      <span class="pl-time" id="time">0.00</span>
      <div class="pl-track" id="track">${review ? `<div class="pl-segs" id="segs"></div>` : ""}<input type="range" id="scrub" min="0" step="${1 / FPS}" aria-label="시간"></div>
      ${review ? `<select id="speed" class="pl-sel" aria-label="빠르기"><option value="1">1배</option><option value="0.5">0.5배</option><option value="0.25">0.25배</option></select>` : ""}
      <button type="button" id="voiceBtn" class="pl-btn" aria-pressed="true">소리</button>
      ${review ? `<button type="button" id="scriptBtn" class="pl-btn" aria-pressed="false">대본</button><span class="pl-warn" id="warn" hidden></span>` : ""}
    </div>`;
  const $ = <T extends HTMLElement>(id: string) => host.querySelector<T>(`#${id}`)!;
  const stage = $("stage"), frame = host.querySelector<HTMLElement>(".pl-frame")!;
  applyTokens(stage);
  stage.classList.add(`theme-${THEME}`);

  // 장면 짓기, 시각 잇기
  const offs: number[] = [];
  let total = 0;
  const roots = scenes.map((s) => {
    const r = document.createElement("div");
    r.className = `scene scene-${s.id}`;
    stage.insertBefore(r, $("cap"));
    s.mount(r);
    offs.push(total);
    total += s.tl.duration;
    return r;
  });

  // 재생 상태
  const scrub = $<HTMLInputElement>("scrub"), timeEl = $("time"), playBtn = $("play");
  const speedSel = review ? $<HTMLSelectElement>("speed") : null;
  const rate = () => Number(speedSel?.value ?? 1);
  let T = 0, playing = false, last = 0, raf = 0, started = false;

  // 나레이션 소리: 장면 시각 + 장면 안 시각. 파일이 아직 없으면(make.ts 전) 소리 없이 시간만 잡힌다
  const clipOf = voices.clips as Record<string, { file: string; sec: number }>;
  const voiceUrl = opt.voiceUrl ?? ((f: string) => `narration/${f}`);
  const clips = scenes.flatMap((s, k) => s.tl.says.map((v) => ({ at: offs[k] + v.at, sec: v.sec, text: v.text, file: clipOf[v.text]?.file })));
  const audios = clips.map((c) => (c.file ? new Audio(voiceUrl(c.file)) : null));
  audios.forEach((a) => a && (a.preload = "auto"));
  let voiceOn = opt.voice ?? true;
  function syncVoice() {
    clips.forEach((c, k) => {
      const a = audios[k];
      if (!a) return;
      const local = T - c.at;
      if (playing && voiceOn && local >= 0 && local < c.sec) {
        a.playbackRate = rate();
        if (a.paused) { a.currentTime = local; a.play().catch(() => {}); }
        else if (Math.abs(a.currentTime - local) > 0.2) a.currentTime = local;
      } else if (!a.paused) a.pause();
    });
  }

  const cap = $("cap"), capB = cap.querySelector("b")!, capS = cap.querySelector("span")!;
  let shownCap = "";

  function sceneAt(x: number) {
    let i = 0;
    for (let k = 0; k < scenes.length; k++) if (x >= offs[k]) i = k;
    return i;
  }

  function render(x: number) {
    x = Math.max(0, Math.min(total, x));
    const i = sceneAt(x), s = scenes[i], t = x - offs[i];
    const fading = i > 0 && s.enter !== "cut" && t < DUR.fade;
    roots.forEach((r, k) => {
      const vis = k === i || (fading && k === i - 1);
      r.style.display = vis ? "" : "none";
      r.style.opacity = k === i && fading ? String(t / DUR.fade) : "1";
      r.style.zIndex = k === i ? "2" : "1";
    });
    if (fading) scenes[i - 1].render(scenes[i - 1].tl.duration);
    s.render(t);

    // 자막: 한 번에 하나, 바뀔 때 200ms 로 나타남
    const c = s.tl.capAt(t);
    const key = c ? c.cap.t + "|" + (c.cap.s ?? "") : "";
    if (key !== shownCap) { capB.textContent = c?.cap.t ?? ""; capS.textContent = c?.cap.s ?? ""; shownCap = key; }
    const ca = c ? IN(Math.min(1, (t - c.at) / DUR.fade)) : 0;
    cap.style.opacity = String(ca);
    cap.style.transform = `translateY(${(1 - ca) * 8}px)`;

    scrub.value = String(x);
    timeEl.textContent = review ? `${x.toFixed(2)} / ${total.toFixed(1)}  ${s.id} ${s.name}` : `${clock(x)} / ${clock(total)}`;
    markScript(i, c?.at ?? -1);
  }

  // 무대 맞추기
  function fit() {
    const z = Math.min(frame.clientWidth / W, frame.clientHeight / H);
    stage.style.transform = `translate(${(frame.clientWidth - W * z) / 2}px, ${(frame.clientHeight - H * z) / 2}px) scale(${z})`;
  }
  const ro = new ResizeObserver(fit);
  ro.observe(frame);
  fit();

  // 재생
  scrub.max = String(total);
  const loop = (ts: number) => {
    if (!playing) return;
    T += ((ts - last) / 1000) * rate();
    last = ts;
    if (T >= total) { T = total; setPlaying(false); }
    render(T);
    syncVoice();
    if (playing) raf = requestAnimationFrame(loop);
  };
  function setPlaying(on: boolean) {
    playing = on;
    if (on) started = true;
    playBtn.textContent = on ? "멈춤" : "재생";
    playBtn.setAttribute("aria-label", on ? "멈춤" : "재생");
    cancelAnimationFrame(raf);
    syncVoice();
    if (on) { if (T >= total) T = 0; last = performance.now(); raf = requestAnimationFrame(loop); }
    else if (review) { const u = new URL(location.href); u.searchParams.set("t", T.toFixed(2)); u.hash = ""; history.replaceState(null, "", u); }
  }
  const seek = (x: number) => { started = true; T = Math.max(0, Math.min(total, x)); render(T); };
  /** 처음 그림: 아직 재생 · 이동 전이고 표지 시각이 있으면 표지, 아니면 T */
  function first() {
    if (started || !opt.poster || T !== 0) return render(T);
    render(opt.poster);
    scrub.value = "0";
    timeEl.textContent = `${clock(0)} / ${clock(total)}`;
  }
  playBtn.onclick = () => setPlaying(!playing);
  scrub.oninput = () => { setPlaying(false); seek(Number(scrub.value)); };

  const voiceBtn = $("voiceBtn");
  voiceBtn.hidden = !audios.some(Boolean); // 소리 파일이 하나도 없으면(나레이션 빼고 내보냄) 단추를 숨긴다
  voiceBtn.setAttribute("aria-pressed", String(voiceOn));
  voiceBtn.onclick = () => {
    voiceOn = !voiceOn;
    voiceBtn.setAttribute("aria-pressed", String(voiceOn));
    syncVoice();
  };

  // 검토용: 장면 띠, 대본 판
  const capEls: { i: number; at: number; el: HTMLElement }[] = [];
  function markScript(i: number, at: number) {
    for (const c of capEls) c.el.classList.toggle("on", c.i === i && c.at === at);
  }
  if (review) {
    const segs = $("segs");
    scenes.forEach((s, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pl-seg";
      b.style.left = `${(offs[k] / total) * 100}%`;
      b.style.width = `${(s.tl.duration / total) * 100}%`;
      b.textContent = `${s.id} ${s.name}`;
      b.title = `${s.id} ${s.name} ${s.tl.duration.toFixed(1)}초`;
      b.onclick = () => { setPlaying(false); seek(offs[k] + 0.001); };
      segs.appendChild(b);
    });

    const script = $("script"), scriptBtn = $("scriptBtn");
    scenes.forEach((s, k) => {
      const h = document.createElement("h3");
      h.textContent = `${s.id} ${s.name}`;
      const d = document.createElement("small");
      d.textContent = `${offs[k].toFixed(1)}초부터 ${s.tl.duration.toFixed(1)}초`;
      h.appendChild(d);
      script.appendChild(h);
      for (const c of s.tl.caps) {
        if (!c.cap.t) continue;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pl-line";
        b.innerHTML = `<time>${(offs[k] + c.at).toFixed(1)}</time><b></b><span></span>`;
        b.querySelector("b")!.textContent = c.cap.t;
        b.querySelector("span")!.textContent = c.cap.s ?? "";
        if (c.cap.say) { const it = document.createElement("i"); it.textContent = `말: ${c.cap.say}`; b.appendChild(it); }
        b.onclick = () => { setPlaying(false); seek(offs[k] + c.at + 0.001); };
        script.appendChild(b);
        capEls.push({ i: k, at: c.at, el: b });
      }
    });
    scriptBtn.onclick = () => {
      script.hidden = !script.hidden;
      scriptBtn.setAttribute("aria-pressed", String(!script.hidden));
      fit();
    };
  }

  // 키: review 는 창 전체, simple 은 영상에 초점이 있을 때만(홈페이지 스크롤 스페이스를 뺏지 않게)
  const keyTarget: EventTarget = review ? window : host;
  if (!review) host.tabIndex = 0;
  const onKey = (ev: Event) => {
    const e = ev as KeyboardEvent;
    if ((e.target as HTMLElement).tagName === "SELECT") return;
    const i = sceneAt(T);
    if (e.key === " ") { setPlaying(!playing); }
    else if (e.key === "ArrowRight") { setPlaying(false); seek(T + (e.shiftKey ? 5 : 1)); }
    else if (e.key === "ArrowLeft") { setPlaying(false); seek(T - (e.shiftKey ? 5 : 1)); }
    else if (!review) return;
    else if (e.key === "]") { setPlaying(false); seek((offs[i + 1] ?? total) + 0.001); }
    else if (e.key === "[") { setPlaying(false); seek((T - offs[i] > 0.5 ? offs[i] : offs[Math.max(0, i - 1)]) + 0.001); }
    else if (e.key === ".") { setPlaying(false); seek(T + 1 / FPS); }
    else if (e.key === ",") { setPlaying(false); seek(T - 1 / FPS); }
    else return;
    e.preventDefault();
  };
  keyTarget.addEventListener("keydown", onKey);

  // 시작 자리(review): ?t= 또는 #s=
  if (review) {
    const q = new URLSearchParams(location.search);
    const hs = new URLSearchParams(location.hash.slice(1)).get("s");
    if (hs) { const k = scenes.findIndex((s) => s.id === hs); if (k >= 0) T = offs[k] + 0.001; }
    else if (q.get("t")) T = Number(q.get("t")) || 0;
  }
  // 움직임 줄이기면 끝 장면만(media.md)
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) T = total;

  // 글꼴: Pretendard 로 그려지지 않으면 알린다(대체 글꼴로 굽지 않는다)
  let alive = true;
  const warns: string[] = [];
  const say = (m: string) => {
    warns.push(m);
    if (!review) { console.warn(`[PrismFilm] ${m}`); return; }
    const warn = $("warn");
    warn.hidden = false;
    warn.textContent = warns.join(", ");
  };
  if (opt.limit && total > opt.limit) say(`${total.toFixed(1)}초, 상한 ${opt.limit}초를 넘음`);
  const faces = ["800 104px Pretendard", "700 54px Pretendard", "600 13px Pretendard", "400 33px Pretendard"];
  Promise.all(faces.map((f) => document.fonts.load(f).catch(() => []))).then((got) => {
    if (!alive) return;
    if (got.some((g) => g.length === 0)) say("Pretendard 를 못 불러옴, 대체 글꼴로 보이는 중");
    first();
  });

  if (review) {
    const w = window as unknown as { __render: (t: number) => void; __duration: number; __voices: unknown };
    w.__render = (x: number) => { setPlaying(false); seek(x); };
    w.__duration = total;
    w.__voices = clips.map((c, k) => ({ ...c, audio: audios[k] }));
  }
  first();

  return {
    destroy() {
      alive = false;
      playing = false;
      cancelAnimationFrame(raf);
      keyTarget.removeEventListener("keydown", onKey);
      ro.disconnect();
      audios.forEach((a) => { if (a) { a.pause(); a.removeAttribute("src"); a.load(); } });
      host.innerHTML = "";
    },
  };
}

/** 0:42 꼴 */
function clock(x: number) {
  const s = Math.floor(x);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
