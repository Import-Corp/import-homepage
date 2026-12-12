import Link from "next/link";
import { company } from "@/lib/site";

const business = [
  ["상호", company.legalName],
  ["대표", company.ceo],
  ["사업자등록번호", company.registrationNumber],
  ["주소", company.address],
  ["연락처", company.phone],
];

const columns = [
  {
    name: "회사",
    links: [
      ["회사 소개", "/company"],
      ["조직", "/org"],
      ["오시는 길", "/location"],
    ],
  },
  {
    name: "사업",
    links: [
      ["회사 프로그램 만들기", "/development"],
      ["반복적인 일 줄이기", "/service"],
      ["시작하는 순서", "/process"],
    ],
  },
  {
    name: "기술",
    links: [
      ["핵심 기술", "/technology"],
      ["활용 사례", "/use-cases"],
      ["일하는 방식", "/fde"],
    ],
  },
  {
    name: "제품",
    links: [
      ["Prism", "/prism"],
      ["물류 재고 영상", "/logistics"],
      ["이커머스 재고 영상", "/ecommerce"],
    ],
  },
  {
    name: "더 보기",
    links: [
      ["해 온 일", "/projects"],
      ["문의하기", "/contact"],
      ["개인정보처리방침", "/privacy"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="foot foot2">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <img
              className="logo"
              src="/import-logo-dark.svg"
              alt="IMPORT"
              width={131}
              height={30}
            />
            <p>새 기술을, 하던 일 안으로</p>
          </div>
          <nav className="foot-cols" aria-label="아래 메뉴">
            {columns.map((column) => (
              <div key={column.name}>
                <p className="foot-name">{column.name}</p>
                {column.links.map(([label, href]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <dl className="biz">
          {business.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="foot-copy">© {company.englishName} Co., Ltd.</p>
      </div>
    </footer>
  );
}
