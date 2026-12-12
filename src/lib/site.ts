export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const company = {
  name: "임포트",
  englishName: "IMPORT",
  legalName: "(주)임포트",
  ceo: "박근영",
  registrationNumber: "321-88-02811",
  address: "서울특별시 강남구 영동대로 602, 6층 티211",
  phone: "010-2954-5558",
};

type Page = {
  label: string;
  title: string;
  description: string;
  parent?: string;
  noindex?: boolean;
};

export const pages: Record<string, Page> = {
  "/": {
    label: "홈",
    title: "임포트(IMPORT) | 새 기술을 하던 일 안으로, 시스템통합(SI)과 업무 자동화",
    description:
      "임포트는 새 기술을 고객이 하던 일 안으로 들여오는 소프트웨어 회사입니다. 금융, 공공, 제조의 업무 시스템을 만드는 시스템통합(SI)과 AI·데이터 솔루션, 문서 업무 제품 Prism을 함께 합니다.",
  },
  "/si": {
    label: "시스템 통합",
    title: "시스템통합(SI), 금융과 공공, 제조의 업무 시스템 개발",
    description:
      "임포트는 금융의 영업과 청약 시스템, 공공의 포털과 교육관리 시스템, 제조의 기준정보와 구매 시스템을 만들고 운영합니다. 구축에서 유지보수까지 한 회사가 맡습니다.",
  },
  "/projects": {
    label: "수행 실적",
    title: "수행 실적, 금융과 공공, 제조의 프로젝트",
    description:
      "임포트가 2023년 설립 이후 수행한 프로젝트입니다. 은행과 보험, 캐피탈의 금융 시스템, 공공기관 시스템, 제조 기업의 업무 시스템을 해마다 모았습니다.",
  },
  "/service": {
    label: "업무 자동화",
    title: "업무 자동화와 문서 자동화 서비스",
    description:
      "임포트의 업무 자동화는 쓰던 문서와 하던 순서를 그대로 둡니다. 엑셀, 한글, 파워포인트로 하던 일에 새 기술을 맞춰 문서 자동화를 돕습니다.",
  },
  "/prism": {
    label: "Prism",
    title: "Prism, 엑셀 자동화와 ERP 자동화를 돕는 워크스페이스 엔진",
    description:
      "임포트가 만든 Prism은 엑셀 양식을 그대로 열어 회사 데이터로 채우는 문서 자동화 소프트웨어입니다. ERP는 그대로 두고, 값마다 출처와 기준일, 버전, 판단을 남깁니다.",
  },
  "/process": {
    label: "도입 프로세스",
    title: "업무 자동화 도입 프로세스",
    description:
      "임포트의 업무 자동화 도입은 상담, 구축, 운영, 유지보수 네 단계입니다. 새 업무를 요구하지 않고 지금 쓰는 문서 한 건에서 시작합니다.",
    parent: "/service",
  },
  "/cases": {
    label: "고객 사례",
    title: "고객 사례",
    description: "임포트의 제품을 도입한 회사의 사례입니다.",
    noindex: true,
  },
  "/company": {
    label: "회사 소개",
    title: "회사 소개, 시스템통합(SI)과 소프트웨어 개발",
    description:
      "임포트 주식회사는 시스템통합(SI)과 소프트웨어 개발을 하는 회사입니다. 2023년 설립 이후 금융과 공공의 업무 시스템을 만들고, 문서 업무를 위한 제품을 만듭니다.",
  },
  "/org": {
    label: "조직",
    title: "조직, 영업과 SI, 연구소",
    description:
      "영업, 구축, 연구가 한 회사 안에서 이어지는 임포트의 조직입니다. SI와 AI 솔루션, 데이터 솔루션 개발을 함께 합니다.",
    parent: "/company",
  },
  "/location": {
    label: "오시는 길",
    title: "오시는 길",
    description:
      "임포트는 서울 강남구 영동대로 602, 9호선 봉은사역 3번 출구 바로 앞에 있습니다. 주소와 지도를 확인하세요.",
    parent: "/company",
  },
  "/contact": {
    label: "문의하기",
    title: "업무 자동화와 시스템통합(SI) 도입 문의",
    description:
      "임포트의 제품 문의와 유지보수 지원, 도입 상담을 받습니다. 엑셀 자동화나 문서 자동화가 필요한 양식 하나로 시작할 수 있습니다.",
  },
  "/privacy": {
    label: "개인정보처리방침",
    title: "개인정보처리방침",
    description: "(주)임포트 홈페이지의 개인정보처리방침입니다.",
    noindex: true,
  },
};
