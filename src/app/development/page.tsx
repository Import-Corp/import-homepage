import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { projects, type Sector } from "@/data/projects";

export const metadata = pageMetadata("/development");

const fields: { sector: Sector; name: string; note: string }[] = [
  {
    sector: "금융",
    name: "금융",
    note: "보험사가 전화로 상담하면서 고객과 같은 화면을 보고 가입까지 마치는 프로그램, 은행에서 보험을 파는 프로그램, 기업 고객이 지점에 가지 않고 은행 일을 보는 프로그램을 만들었습니다",
  },
  {
    sector: "공공",
    name: "공공",
    note: "공공기관의 홈페이지, 교육을 신청하고 관리하는 프로그램, 상담 프로그램을 새로 만들고 이어서 관리합니다",
  },
  {
    sector: "제조·기업",
    name: "제조와 기업",
    note: "품목이나 거래처처럼 회사 전체가 함께 쓰는 정보를 관리하는 프로그램, 구매와 연구개발을 관리하는 프로그램, 사내 교육 프로그램과 모바일 앱을 만들었습니다",
  },
];

export default function DevelopmentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/development")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <nav className="subnav" aria-label="사업 안의 화면">
              <Link href="/development" aria-current="page">
                회사 프로그램 만들기
              </Link>{" "}
              <Link href="/service">반복적인 일 줄이기</Link>{" "}
              <Link href="/process">시작하는 순서</Link>
            </nav>
            <p className="t-tail">회사 프로그램 만들기</p>
            <h1 className="t-title">
              회사에서 쓰는 프로그램을 만들고, 만든 뒤에도 계속 관리합니다
            </h1>
            <p className="t-body">
              보험 상담 화면이나 회사의 구매 관리처럼, 회사마다 필요한 프로그램을 만드는 일입니다.
              개발자가 고객 회사에 들어가 함께 일하며 만듭니다. 2023년부터 {projects.length}건을
              맡았습니다
            </p>
          </div>
          <section className="blk">
            <h2 className="t-name">맡는 일</h2>
            <div className="pans pans-4">
              <article className="pan">
                <span className="t-num hand">01</span>
                <h3 className="t-name">새로 만들기</h3>
                <p className="t-small">없던 프로그램을 만들고, 낡은 프로그램을 새로 바꿉니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">02</span>
                <h3 className="t-name">더 좋게 고치기</h3>
                <p className="t-small">지금 쓰는 프로그램에 필요한 기능을 더합니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">03</span>
                <h3 className="t-name">맡아서 관리하기</h3>
                <p className="t-small">만든 뒤에도 문제없이 돌아가는지 살피고 고칩니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">04</span>
                <h3 className="t-name">모바일 앱과 웹</h3>
                <p className="t-small">휴대폰 앱과 홈페이지를 만들고, 누구나 쓰기 쉽게 고칩니다</p>
              </article>
            </div>
          </section>
          {fields.map((field) => (
            <section key={field.sector} className="blk si-field">
              <div className="si-head">
                <h2 className="t-name">{field.name}</h2>
                <p className="t-body">{field.note}</p>
              </div>
              <ul className="si-list">
                {projects
                  .filter((item) => item.sector === field.sector)
                  .map((item) => (
                    <li key={item.title}>
                      <span>{item.year}</span>
                      {item.title}
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          <section className="blk">
            <div className="btns">
              <Link className="btn btn-main" href="/contact">
                문의하기
              </Link>{" "}
              <Link className="btn btn-line" href="/projects">
                해 온 일 모두 보기
              </Link>{" "}
              <Link className="btn btn-line" href="/fde">
                일하는 방식 보기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
