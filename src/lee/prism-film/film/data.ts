// 영상에 쓰는 물류 자료. 값은 test-forms/logistics-scenario 의 연습 파일 그대로(지어낸 값).
//   재고 현황_2026-11-30 : 2 받는 파일/창고/재고 현황_2026-11-30.xlsx
//   재고 현황_2026-12-31 : 4 시연 추가/재고 현황_2026-12-31.xlsx
//   박스당 개수           : 1 누리상사 대장/01 품목 대응표.xlsx
// 「창고 재고 보고」는 영상용으로 짠 문서다(4 시연 추가 의 「창고 재고 보고 (빈 양식)」 파일이 지금 이 PC 에 없음 — 대본.md 「확인할 것」).

export type V = string | number | null;

export const FILE_NOV = "재고 현황_2026-11-30.xlsx";
export const FILE_DEC = "재고 현황_2026-12-31.xlsx";
export const WAREHOUSE = "가상 한빛물류 이천센터";
export const COMPANY = "가상 누리상사";
export const DATASET = "재고 현황";
export const NOV = "2026-11-30";
export const DEC = "2026-12-31";

/** 품목: 창고 코드, 창고 품명, 11월 가용 · 보류, 12월 가용 · 보류, 박스당 개수, 12월 비고 */
export const ITEMS = [
  { code: "HB-0012", name: "세제2L", nov: [170, 0], dec: [210, 0], per: 12, decNote: "" },
  { code: "HB-0013", name: "세제리필1.2L", nov: [50, 0], dec: [30, 0], per: 16, decNote: "" },
  { code: "HB-0021", name: "세탁세제3L", nov: [120, 0], dec: [90, 0], per: 6, decNote: "" },
  { code: "HB-0022", name: "유연제2.5L", nov: [110, 0], dec: [110, 0], per: 6, decNote: "" },
  { code: "HB-0031", name: "키친타올6R", nov: [110, 0], dec: [60, 0], per: 8, decNote: "" },
  { code: "HB-0032", name: "화장지30R", nov: [90, 0], dec: [110, 0], per: 2, decNote: "" },
  { code: "HB-0041", name: "물티슈100", nov: [130, 1], dec: [90, 0], per: 20, decNote: "11월 반품 보류분 폐기" },
  { code: "HB-0042", name: "고무장갑M", nov: [44, 0], dec: [34, 0], per: 50, decNote: "" },
] as const;

/** 받은 파일 「재고 현황」(11월 30일) 시트 그대로: 위 세 줄은 제목 · 보낸 곳 · 기준일, 넷째 줄이 머리글 */
export function warehouseSheet(): V[][] {
  return [
    ["재고 현황", null, null, null, null, null],
    ["보낸 회사", WAREHOUSE, "받는 회사", COMPANY, null, null],
    ["기준일", NOV, "작성일", NOV, null, null],
    ["상품코드", "상품명", "가용(박스)", "보류(박스)", "합계(박스)", "비고"],
    ...ITEMS.map((i) => [i.code, i.name, i.nov[0], i.nov[1], i.nov[0] + i.nov[1], i.nov[1] ? "반품 보류" : null] as V[]),
  ];
}
export const WAREHOUSE_HEADER_ROW = 3; // 0 부터 센 넷째 줄

/** 누리상사 문서 「창고 재고 보고」: 재고 현황에서 가용 · 보류, 품목 대응표에서 박스당 개수, 가용(개)는 양식 수식 */
export function reportSheet(which: "nov" | "dec"): V[][] {
  const asof = which === "nov" ? NOV : DEC;
  return [
    ["창고 재고 보고", null, null, null, null, null],
    ["기준일", asof, null, null, null, null],
    ["상품코드", "상품명", "가용(박스)", "보류(박스)", "박스당 개수", "가용(개)"],
    ...ITEMS.map((i) => {
      const [a, b] = which === "nov" ? i.nov : i.dec;
      return [i.code, i.name, a, b, i.per, a * i.per] as V[];
    }),
  ];
}
export const REPORT_HEADER_ROW = 2;
export const REPORT_ASOF = { r: 1, c: 1 };
/** 새 기준일에 바뀌는 칸(가용 · 보류). 수식 칸 가용(개)는 따라 바뀌므로 세지 않는다 */
export function changedCells(): { r: number; c: number; from: number; to: number }[] {
  const out: { r: number; c: number; from: number; to: number }[] = [];
  ITEMS.forEach((i, k) => {
    for (const c of [0, 1]) if (i.nov[c] !== i.dec[c]) out.push({ r: REPORT_HEADER_ROW + 1 + k, c: 2 + c, from: i.nov[c], to: i.dec[c] });
  });
  return out;
}
