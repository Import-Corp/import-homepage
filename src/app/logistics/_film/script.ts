// 대본: 영상의 모든 글은 여기에만 있다. 영상 전체는 60초 안(main.ts LIMIT). 글을 고치면 장면 길이도 읽는 시간 규칙대로 따라 바뀐다.
// 나레이션(say): 자막과 따로 쓴 짧은 말(사용자 12/7 — 자막을 다 읽으면 60초를 넘음). 소리 파일은 narration/make.ts 가 만든다.
// 목소리 · 쓰지 않는 말: 메시지.md 2번. 발표 톤(사용자 12/7): 끝맺음 「-ㅂ니다」, 흐름 잇는 말은 「이제」 「보시듯」 「그리고」 세 곳만. 화면 글 규칙: 한글, 이모지 · 글 화살표 · 가운데 점으로 잇기 없음, 한 줄에 한 뜻. 자막 제목 한 줄, 둘째 줄 한 줄.

import type { Cap } from "./core/timeline";

export const OPEN = {
  q: "매달 받는 재고 파일, 또 붙여 넣고 계신가요",
  /** 나레이션: 머리 물음이 뜰 때 */
  say: "매달 받는 재고 파일, 또 붙여 넣고 계신가요?",
  title: ["받은 파일 그대로,", "다음 달엔 ", "바뀐 칸만"], // 셋째 조각이 강조 말(hand)
  /** 밝은 판 처음 장면의 흩어진 파일 카드(연습 파일 이름). pick 은 다음 장면으로 들려 가는 카드 */
  cards: [
    { name: "A운송 운송료 청구 내역서_2026-11.xlsx", from: "가상 A운송", x: 980, y: 230, rot: -3, pick: false },
    { name: "출고 실적_2026-11.xlsx", from: "가상 한빛물류 이천센터", x: 1180, y: 430, rot: 2, pick: false },
    { name: "월 보고서_2026-11.xlsx", from: "가상 누리상사", x: 1010, y: 620, rot: -1.5, pick: false },
    { name: "재고 현황_2026-11-30.xlsx", from: "가상 한빛물류 이천센터", x: 1120, y: 800, rot: 1.5, pick: true },
  ],
};

export const HEADER = {
  pick: { t: "받은 파일의 제목 줄을 짚습니다", s: "넷째 줄이 제목 줄입니다", say: "받은 파일에서 제목 줄만 짚어 줍니다." },
  concept: { t: "열마다 우리가 쓰는 이름을 붙입니다", s: "상품코드 열은 품목을 가리킵니다", say: "열마다 우리 회사가 쓰는 이름을 붙이고," },
  accept: { t: "확인하면 데이터셋이 됩니다", s: "재고 현황, 11월 30일 자", say: "확인하면 바로 데이터셋이 됩니다." },
} satisfies Record<string, Cap>;

export const SHARED = {
  many: { t: "데이터셋 하나를 여러 문서가 씁니다", s: "회사 기록은 아래에 한 벌 둡니다", say: "이 데이터셋 하나를 여러 문서가 함께 씁니다." },
} satisfies Record<string, Cap>;

export const NEWDATE = {
  arrive: { t: "이제 12월 31일 파일이 왔습니다", say: "다음 달 파일이 오면," },
  lift: { t: "바뀌는 칸만 떠오릅니다", s: "아직 반영하지 않은 값입니다", say: "바뀐 칸만 떠오릅니다." },
  sheet: { t: "보시듯 옛 값 위에 새 값이 뜹니다", say: "문서에서도 옛 값 위에 새 값이 보입니다." },
} satisfies Record<string, Cap>;

export const RECORD = {
  press: { t: "반영하면 새 값으로 바뀝니다", s: "누른 순간이 기록됩니다", say: "반영하면 새 값으로 바뀌고, 그 순간이 기록됩니다." },
  carbon: { t: "회사 기록에도 남습니다", s: "앞 버전은 지우지 않습니다", say: "앞 버전은 지우지 않고 그대로 남깁니다." },
} satisfies Record<string, Cap>;

export const SOURCE = {
  one: { t: "값마다 출처가 붙어 있습니다", s: "한빛물류의 12월 31일 재고 현황", say: "그리고 값마다, 어디서 왔는지 바로 보입니다." },
  two: { t: "옆 칸은 품목 코드표에서 옵니다", say: "옆 칸은 품목 코드표에서 왔고," },
  three: { t: "그리고 계산한 칸은 수식을 따라갑니다", s: "두 출처가 함께 보입니다", say: "계산한 칸은 두 출처를 함께 보여 줍니다." },
} satisfies Record<string, Cap>;

export const END = {
  title: ["받은 파일 그대로, ", "값마다 출처까지"], // 둘째 조각이 강조 말. 처음 큰 제목과 짝
  sub: "쓰던 엑셀 양식으로 바로 시작합니다", // 행동 한 줄(메시지.md). 링크 · 연락처가 정해지면 바꾼다
  /** 나레이션: 큰 제목이 뜰 때 */
  say: "받은 파일 그대로, 값마다 출처까지. 쓰던 엑셀 양식으로 바로 시작하세요.",
};

/** 버튼 · 표시 글(제품 화면의 글). 쉬운 말로 바꿈(사용자 12/7) — 실제 제품 글과 다르다(디자인-요청.md 8번) */
export const EASY = { updated: (n: number) => `바뀐 칸 ${n}`, codeTable: "품목 코드표", docFormula: "문서 수식", day: "날짜", inputs: "계산에 쓴 값" };

export const UI = {
  accept: "확인",
  accepted: "확인함",
  align: "새 날짜로 반영",
  aligned: "반영함",
  headerTag: "제목 줄 4행",
  evidence: "출처",
};
