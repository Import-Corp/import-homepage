export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const company = {
  name: "임포트",
  englishName: "IMPORT",
  legalName: "임포트 주식회사",
  ceo: "박근영",
  registrationNumber: "321-88-02811",
  address: "서울특별시 강남구 영동대로 602, 6층 티211",
  phone: "010-2954-5558",
  email: "admin@import.town",
  devEmail: "dev@import.town",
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
    title: "임포트(IMPORT) | 일하던 방식 그대로, 업무 프로그램 개발과 업무 자동화",
    description:
      "임포트는 새 기술을 고객이 하던 일 안으로 들여오는 소프트웨어 회사입니다. 은행과 보험사, 공공기관, 제조 회사가 쓰는 업무 프로그램을 만들고, 엑셀 문서 일을 덜어 주는 제품 Prism을 만듭니다.",
  },
  "/development": {
    label: "회사 프로그램 만들기",
    title: "업무 프로그램 개발, 금융과 공공, 제조",
    description:
      "임포트는 은행과 보험사, 공공기관, 제조 회사가 날마다 쓰는 업무 프로그램을 만듭니다. 새로 만드는 일부터 만든 뒤 관리하는 일까지 한 회사가 맡습니다.",
  },
  "/projects": {
    label: "프로젝트",
    title: "프로젝트, 금융과 공공, 제조에서 해 온 일",
    description:
      "임포트가 2023년부터 맡아 온 프로젝트입니다. 은행과 보험사, 공공기관, 제조 회사와 한 일을 해마다 모았습니다.",
  },
  "/technology": {
    label: "핵심 기술",
    title: "핵심 기술, 문서 일을 AI가 돕게 만드는 여덟 가지",
    description:
      "임포트가 Prism에 담아 가는 기술 여덟 가지입니다. 회사의 업무 지도(온톨로지), 파일 종류를 가리지 않는 문서, 검토를 준비하는 AI, 숫자마다 따라다니는 근거를 쉬운 말로 소개합니다.",
  },
  "/use-cases": {
    label: "활용 사례",
    title: "활용 사례(Use Cases), 제안서와 재고 관리",
    description:
      "임포트의 기술이 실제 일에서 어떻게 쓰이는지 보여 드립니다. 제안서 쓰기, 물류 재고, 쇼핑몰 재고를 어려움과 푸는 방법, 달라지는 점으로 나누어 설명합니다.",
  },
  "/fde": {
    label: "일하는 방식",
    title: "일하는 방식, 고객 회사 안에서 함께 만드는 개발(FDE)",
    description:
      "임포트의 개발자는 고객이 일하는 곳에 들어가 함께 일하며 프로그램을 만듭니다. 흔히 FDE(Forward Deployed Engineer)라고 부르는 방식입니다.",
  },
  "/service": {
    label: "반복적인 일 줄이기",
    title: "업무 자동화와 문서 자동화 서비스",
    description:
      "임포트의 업무 자동화는 쓰던 문서와 하던 순서를 그대로 둡니다. 엑셀, 한글, 파워포인트로 하던 일에 새 기술을 맞춰 문서 자동화를 돕습니다.",
  },
  "/prism": {
    label: "Prism",
    title: "Prism, 엑셀 자동화와 ERP 자동화를 돕는 문서 도구",
    description:
      "임포트가 만든 Prism은 엑셀 양식을 그대로 열어 회사 데이터로 채우는 문서 자동화 소프트웨어입니다. ERP는 그대로 두고, 값마다 출처와 기준일, 버전, 판단을 남깁니다.",
  },
  "/process": {
    label: "시작하는 순서",
    title: "업무 자동화 도입 순서",
    description:
      "임포트의 업무 자동화는 함께 보기, 연결하기, 써 보기, 관리하기 네 단계로 시작합니다. 새로 배울 것 없이 지금 쓰는 엑셀 파일 하나로 시작합니다.",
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
    title: "회사 소개, 업무 프로그램 개발과 업무 자동화",
    description:
      "임포트 주식회사는 업무 프로그램을 만드는 소프트웨어 회사입니다. 2023년부터 금융과 공공 분야의 업무 프로그램을 만들고, 문서 일을 덜어 주는 제품을 만듭니다.",
  },
  "/org": {
    label: "조직",
    title: "조직, 영업과 개발, 연구소",
    description:
      "상담부터 개발, 연구까지 한 회사 안에서 하는 임포트의 조직입니다. 업무 프로그램 개발과 AI, 데이터 연구를 함께 합니다.",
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
    title: "업무 자동화와 프로그램 개발 문의",
    description:
      "임포트의 개발 의뢰와 제품 문의, 쓰는 중 도움 요청, 투자와 제휴 문의를 받습니다. 엑셀 자동화나 문서 자동화가 필요한 양식 하나로 시작할 수 있습니다.",
  },
  "/privacy": {
    label: "개인정보처리방침",
    title: "개인정보처리방침",
    description: "임포트 주식회사 홈페이지의 개인정보처리방침입니다.",
    noindex: true,
  },
};
