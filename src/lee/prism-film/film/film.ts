// 장면 차례와 길이 상한. 장면을 빼거나 바꾸려면 여기 줄만 고친다.
// 검토 페이지(main.ts)와 Next 모듈(next/PrismFilm.tsx)이 함께 쓴다.
import { open } from "./scenes/00-open";
import { header } from "./scenes/01-header";
import { shared } from "./scenes/02-shared";
import { newDate } from "./scenes/03-new-date";
import { record } from "./scenes/04-record";
import { source } from "./scenes/05-source";
import { end } from "./scenes/06-end";

/** 영상 전체 길이 상한(초). 사용자 12/7: 1분 이내 */
export const LIMIT = 60;

export const SCENES = [open, header, shared, newDate, record, source, end];

/** 홈페이지 표지(재생 전 그림): 처음 장면에서 큰 제목과 파일 카드가 다 놓인 뒤, 카드가 들리기 전 */
export const POSTER = open.tl.start("pick") - 0.1;
