// 시간 도구: 모든 장면은 시간 t 하나로 그린다(같은 t 면 언제나 같은 그림).

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** t 가 a~b 사이에서 0~1 */
export const seg = (t: number, a: number, b: number) => (b <= a ? (t >= a ? 1 : 0) : clamp((t - a) / (b - a)));
/** 0 에서 1 로 갔다가 0 으로(한 번 짙어졌다 사라짐) */
export const pulse = (p: number) => Math.sin(Math.PI * clamp(p));

/** CSS cubic-bezier 와 같은 곡선 */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
      const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
      if (Math.abs(d) < 1e-6) break;
      t = clamp(t - cx / d);
    }
    return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  };
}

// 제품 곡선 그대로(media.md 「움직임을 영상에서 크게」, LayerDiagram 견본)
export const UP = bezier(0.2, 0.8, 0.2, 1.15); // 떠오름
export const DOWN = bezier(0.3, 1.25, 0.5, 1); // 내려앉음
export const MOVE = bezier(0.4, 0, 0.2, 1); // 카메라 다가감 · 물러남, 판 옮김
export const IN = bezier(0.2, 0.8, 0.2, 1); // 나타남

// 영상 시간(초). 제품 시간을 늘린 값 — media.md
export const DUR = {
  lift: 0.7, // 떠오름(제품 180ms)
  settle: 0.9, // 내려앉음(제품 180ms)
  stamp: 0.8, // 찍힘(제품 500ms)
  step: 0.12, // 칸 차례(제품 80~90ms)
  camera: 0.7, // 다가감 · 물러남
  fade: 0.2, // 장면 넘김 겹쳐 사라짐
  dwell: 1.2, // 떠 있는 채 머묾(이보다 짧게 두지 않음)
  beforePress: 0.5, // 누르기 전 단추가 놓인 채 머묾
  glow: 0.4, // 빛 번짐 켜짐
} as const;

/** 자막 하나를 읽는 시간: 2.5초 이상, 15자마다 1초 더(media.md 「글자 크기」) */
export function readTime(title: string, sub = ""): number {
  const n = (title + sub).replace(/\s/g, "").length;
  return 2.5 + Math.floor(n / 15);
}
