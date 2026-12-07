import Link from "next/link";
import { company } from "@/lib/site";

const business = [
  ["상호", company.legalName],
  ["대표", company.ceo],
  ["사업자등록번호", company.registrationNumber],
  ["주소", company.address],
  ["연락처", company.phone],
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <img className="logo" src="/import-logo-dark.svg" alt="IMPORT" width={131} height={30} />
        <nav className="foot-nav" aria-label="아래 메뉴">
          <Link href="/service">서비스</Link>
          <Link href="/cases">고객 사례</Link>
          <Link href="/company">회사</Link>
          <Link href="/contact">지원</Link>
        </nav>
        <dl className="biz">
          {business.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link className="agree-link" href="/privacy">
          개인정보처리방침
        </Link>
      </div>
    </footer>
  );
}
