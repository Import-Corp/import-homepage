// 판: 밝은 판이 기본(사용자 12/7). 판마다 다른 값은 film.css 의 .theme-light / .theme-dark 에서 --f-* 변수로만 갈린다.
// 고르는 곳: 먼저 globalThis.__PRISM_FILM_THEME__(Next 모듈이 영상 코드를 불러오기 전에 넣는다), 없으면 주소 ?theme=dark(검토 페이지).
// 장면 시간표가 파일을 불러올 때 판을 읽으므로, 한 페이지에서 판은 처음 정한 것으로 고정된다.
export type Theme = "light" | "dark";
const hint = (globalThis as { __PRISM_FILM_THEME__?: Theme }).__PRISM_FILM_THEME__;
const fromUrl = typeof location !== "undefined" && new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : "light";
export const THEME: Theme = hint ?? fromUrl;
export const isDark = THEME === "dark";
