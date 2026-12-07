import type { Timeline } from "./timeline";

/** 장면 하나 = 파일 하나. 시간표(tl)와 그리기(render)만 가진다 */
export interface Scene {
  /** 차례 번호 「01」 — 주소 #s=01 로 바로 간다 */
  id: string;
  /** 재생기 목록에 보이는 이름 */
  name: string;
  /** 앞 장면에서 들어오는 방식. 같은 그림이 이어지면 cut, 아니면 200ms 겹쳐 사라짐(media.md 「화면 밖 장면」) */
  enter?: "fade" | "cut";
  tl: Timeline;
  /** 처음 한 번: root 안에 장면의 DOM 을 짓는다 */
  mount(root: HTMLElement): void;
  /** 장면 안의 시간 t(초)의 모습을 그린다. 같은 t 면 언제나 같은 그림 */
  render(t: number): void;
}
