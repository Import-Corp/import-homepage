// 만든 파일(workspace-engine docs/film/export-next.ts). 손으로 고치지 않는다.
// 글꼴과 나레이션 파일. new URL(…, import.meta.url) 이라 번들러가 파일을 싣고 주소를 준다.
const FONTS: [number, string][] = [
  [400, new URL("./fonts/Pretendard-Regular.woff2", import.meta.url).href],
  [600, new URL("./fonts/Pretendard-SemiBold.woff2", import.meta.url).href],
  [700, new URL("./fonts/Pretendard-Bold.woff2", import.meta.url).href],
  [800, new URL("./fonts/Pretendard-ExtraBold.woff2", import.meta.url).href],
];

/** @font-face 는 섀도 DOM 안에서 먹지 않아 문서 머리에 한 번 넣는다 */
export function ensureFonts() {
  if (document.getElementById("prism-film-fonts")) return;
  const s = document.createElement("style");
  s.id = "prism-film-fonts";
  s.textContent = FONTS.map(([w, u]) => `@font-face { font-family: Pretendard; font-weight: ${w}; src: url("${u}") format("woff2"); font-display: block; }`).join("\n");
  document.head.appendChild(s);
}

/** voices.json 의 file → 주소 */
export const VOICE_URLS: Record<string, string> = {

};
