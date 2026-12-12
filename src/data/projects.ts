export type Sector = "금융" | "공공" | "제조·기업";

export type Project = {
  year: number;
  client: string;
  title: string;
  sector: Sector;
  // 연혁에 괄호로 함께 적혀 있던 회사
  via?: string;
};

export const sectors: Sector[] = ["금융", "공공", "제조·기업"];

// 실제로 수행한 프로젝트만 넣는다. 최근 것이 위
export const projects: Project[] = [
  {
    year: 2026,
    client: "IMM",
    title: "IMM 자산운용사 AI 및 Admin 회계 시스템 개발",
    sector: "금융",
    via: "겟스마트에이아이",
  },
  {
    year: 2026,
    client: "소방안전원",
    title: "소방안전원 시스템 유지보수",
    sector: "공공",
  },
  {
    year: 2026,
    client: "에코비트",
    title: "에코비트 통합운영관리 시스템 용역",
    sector: "제조·기업",
    via: "겟스마트에이아이",
  },
  {
    year: 2026,
    client: "삼성SDS",
    title: "삼성SDS LMS 개발 고도화 용역",
    sector: "제조·기업",
    via: "겟스마트에이아이",
  },
  {
    year: 2026,
    client: "코리안리재보험",
    title: "코리안리재보험 솔로몬시스템 고도화 용역",
    sector: "금융",
  },
  {
    year: 2026,
    client: "에코비트",
    title: "에코비트 프로젝트 1, 2차",
    sector: "제조·기업",
    via: "겟스마트에이아이",
  },
  {
    year: 2025,
    client: "제이시스메디칼",
    title: "Jeisys 메디칼 LMS & Webinars",
    sector: "제조·기업",
  },
  {
    year: 2025,
    client: "하나캐피탈",
    title: "하나캐피탈 앱웹 접근성 강화 및 개선 사업",
    sector: "금융",
  },
  {
    year: 2025,
    client: "KB손해보험",
    title: "KB손해보험 장기 GA TM 하이브리드 세일즈 시스템 구축",
    sector: "금융",
  },
  {
    year: 2025,
    client: "소방안전원",
    title: "소방안전원 교육관리 시스템 & 포탈 차세대 구축",
    sector: "공공",
  },
  {
    year: 2025,
    client: "흥국생명",
    title: "흥국생명 방카슈랑스 시스템 운영",
    sector: "금융",
  },
  {
    year: 2025,
    client: "SK온",
    title: "SK 온 MDM NPP(MRO) 고도화, PP 기준정보 내재화",
    sector: "제조·기업",
  },
  {
    year: 2024,
    client: "국가과학기술인력개발원",
    title: "국가과학기술인력개발원 알파캠퍼스 시스템 고도화 사업",
    sector: "공공",
  },
  {
    year: 2024,
    client: "SK온",
    title: "SK 온 Infra 구매 프로세스 개선(Bi-on)",
    sector: "제조·기업",
  },
  {
    year: 2024,
    client: "삼성화재",
    title: "삼성화재 TM 미러링 방식 전자청약 시스템 구축",
    sector: "금융",
  },
  {
    year: 2024,
    client: "현대트랜시스",
    title: "현대트랜시스 R&D 통합 관리 플랫폼 구축",
    sector: "제조·기업",
  },
  {
    year: 2024,
    client: "롯데손해보험",
    title: "롯데손해보험 보이는 TM(TM Mirroring) 시스템 구축",
    sector: "금융",
  },
  {
    year: 2023,
    client: "",
    title: "OCEAN-H 확산구축 및 BiOK 고도화",
    sector: "제조·기업",
  },
  {
    year: 2023,
    client: "교원",
    title: "㈜교원 N 구몬 앱 개발",
    sector: "제조·기업",
  },
  {
    year: 2023,
    client: "한국교직원공제회",
    title: "한국교직원공제회 모바일 APP 구축 및 홈페이지 개발",
    sector: "금융",
  },
  {
    year: 2023,
    client: "신한은행",
    title: "신한은행 기업비대면 추가 DT 과제",
    sector: "금융",
  },
  {
    year: 2023,
    client: "서울외국인주민지원센터",
    title: "서울외국인주민지원센터 포탈 고도화 및 유지보수",
    sector: "공공",
  },
  {
    year: 2023,
    client: "서울외국인주민지원센터",
    title: "서울외국인주민지원센터 상담시스템 고도화 및 유지보수",
    sector: "공공",
  },
];

// 프로젝트가 아닌 회사의 일
export const milestones: Record<number, { first?: string[]; last?: string[] }> = {
  2026: { first: ["워크스페이스 엔진 Prism 출시"] },
  2023: { last: ["임포트 주식회사 법인 설립"] },
};

export const years = [...new Set(projects.map((item) => item.year))];

export const clients = [...new Set(projects.map((item) => item.client).filter(Boolean))];

export const countBy = (sector: Sector) => projects.filter((item) => item.sector === sector).length;

export const facts = {
  founded: 2023,
  members: 11,
  projects: projects.length,
  clients: clients.length,
};
