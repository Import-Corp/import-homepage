export type CaseItem = {
  name: string;
  kind: string;
  summary: string;
  document: string;
  product: string;
  href: string;
};

// 고객사가 공개를 허락한 실제 사례만 넣는다
export const cases: CaseItem[] = [];

export const kinds = ["자산운용", "증권", "은행", "보험", "제조", "공공"];
