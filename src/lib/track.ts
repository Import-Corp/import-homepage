// 방문 통계(GA4)로 보내는 한 줄. 측정 ID가 없거나 gtag가 막혀 있으면 아무 일도 하지 않는다.
// 개인을 알아볼 수 있는 값(이름, 이메일, 적은 글)은 절대 넘기지 않는다.
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

// gtag.js가 내려받아지기 전에도 줄을 세워 둔다. 설정이 맨 앞에 오도록 처음 한 번만 준비한다
export function ready() {
  if (!GA_ID || typeof window === "undefined") return false;
  if (!window.gtag) {
    const layer = (window.dataLayer = window.dataLayer || []);
    window.gtag = function gtag() {
      // gtag.js는 배열이 아니라 arguments 그대로를 읽는다
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };
    window.gtag("js", new Date());
    // 처음 연 화면은 구글 태그가 스스로 한 번 보낸다(send_page_view: false 를 줘도 보낸다)
    window.gtag("config", GA_ID);
  }
  return true;
}

export function track(name: string, params: Params = {}) {
  if (!ready()) return;
  window.gtag?.("event", name, params);
}
