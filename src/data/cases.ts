export type CaseItem = {
  name: string;
  kind: string;
  summary: string;
  document: string;
  product: string;
};

export const cases: CaseItem[] = [
  {
    name: "A 운용사",
    kind: "자산운용",
    summary: "확인한 값을 다음 제안서에서 다시 씁니다",
    document: "출자사업 제안서",
    product: "Prism, 2026",
  },
  {
    name: "B 증권사",
    kind: "증권",
    summary: "새 기준일 값으로 바뀐 셀만 확인합니다",
    document: "정기 기관 보고",
    product: "Prism, 2026",
  },
  {
    name: "C 은행",
    kind: "은행",
    summary: "지난 자료의 판단을 그대로 이어 씁니다",
    document: "실사 자료",
    product: "Prism, 2026",
  },
  {
    name: "G 운용사",
    kind: "자산운용",
    summary: "새 기준일 값으로 바뀐 셀만 확인합니다",
    document: "정기 기관 보고",
    product: "Prism, 2026",
  },
  {
    name: "H 증권사",
    kind: "증권",
    summary: "지난 자료의 판단을 그대로 이어 씁니다",
    document: "실사 자료",
    product: "Prism, 2026",
  },
  {
    name: "L 기관",
    kind: "공공",
    summary: "담당자가 바뀌어도 값의 출처가 남습니다",
    document: "포트폴리오 보고",
    product: "Prism, 2026",
  },
  {
    name: "M 운용사",
    kind: "자산운용",
    summary: "지난 자료의 판단을 그대로 이어 씁니다",
    document: "실사 자료",
    product: "Prism, 2026",
  },
  {
    name: "Q 제조사",
    kind: "제조",
    summary: "담당자가 바뀌어도 값의 출처가 남습니다",
    document: "포트폴리오 보고",
    product: "Prism, 2026",
  },
  {
    name: "R 기관",
    kind: "공공",
    summary: "값마다 누가 확인했는지 바로 보입니다",
    document: "감사 대응 자료",
    product: "Prism, 2026",
  },
  {
    name: "V 보험사",
    kind: "보험",
    summary: "담당자가 바뀌어도 값의 출처가 남습니다",
    document: "포트폴리오 보고",
    product: "Prism, 2026",
  },
  {
    name: "W 제조사",
    kind: "제조",
    summary: "값마다 누가 확인했는지 바로 보입니다",
    document: "감사 대응 자료",
    product: "Prism, 2026",
  },
  {
    name: "X 기관",
    kind: "공공",
    summary: "확인한 값을 다음 제안서에서 다시 씁니다",
    document: "출자사업 제안서",
    product: "Prism, 2026",
  },
  {
    name: "D 보험사",
    kind: "보험",
    summary: "제출 전에 문서마다 다른 값을 먼저 찾습니다",
    document: "분기 영업보고",
    product: "Prism, 2025",
  },
  {
    name: "E 제조사",
    kind: "제조",
    summary: "빈 표를 회사 데이터로 한 번에 채웁니다",
    document: "내부 운용 보고",
    product: "Prism, 2025",
  },
  {
    name: "I 은행",
    kind: "은행",
    summary: "제출 전에 문서마다 다른 값을 먼저 찾습니다",
    document: "분기 영업보고",
    product: "Prism, 2025",
  },
  {
    name: "J 보험사",
    kind: "보험",
    summary: "빈 표를 회사 데이터로 한 번에 채웁니다",
    document: "내부 운용 보고",
    product: "Prism, 2025",
  },
  {
    name: "N 증권사",
    kind: "증권",
    summary: "제출 전에 문서마다 다른 값을 먼저 찾습니다",
    document: "분기 영업보고",
    product: "Prism, 2025",
  },
  {
    name: "O 은행",
    kind: "은행",
    summary: "빈 표를 회사 데이터로 한 번에 채웁니다",
    document: "내부 운용 보고",
    product: "Prism, 2025",
  },
  {
    name: "S 운용사",
    kind: "자산운용",
    summary: "제출 전에 문서마다 다른 값을 먼저 찾습니다",
    document: "분기 영업보고",
    product: "Prism, 2025",
  },
  {
    name: "T 증권사",
    kind: "증권",
    summary: "빈 표를 회사 데이터로 한 번에 채웁니다",
    document: "내부 운용 보고",
    product: "Prism, 2025",
  },
  {
    name: "F 기관",
    kind: "공공",
    summary: "여러 문서의 숫자가 한 곳에서 나옵니다",
    document: "이사회 보고",
    product: "Prism, 2024",
  },
  {
    name: "K 제조사",
    kind: "제조",
    summary: "여러 문서의 숫자가 한 곳에서 나옵니다",
    document: "이사회 보고",
    product: "Prism, 2024",
  },
  {
    name: "P 보험사",
    kind: "보험",
    summary: "여러 문서의 숫자가 한 곳에서 나옵니다",
    document: "이사회 보고",
    product: "Prism, 2024",
  },
  {
    name: "U 은행",
    kind: "은행",
    summary: "여러 문서의 숫자가 한 곳에서 나옵니다",
    document: "이사회 보고",
    product: "Prism, 2024",
  },
];

export const kinds = ["자산운용", "증권", "은행", "보험", "제조", "공공"];
