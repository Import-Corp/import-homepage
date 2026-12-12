import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { projects, type Sector } from "@/data/projects";

export const metadata = pageMetadata("/si");

const fields: { sector: Sector; name: string; note: string }[] = [
  {
    sector: "금융",
    name: "금융의 영업과 청약",
    note: "보험의 TM 전자청약과 하이브리드 세일즈, 방카슈랑스, 은행의 기업 비대면, 재보험과 자산운용의 업무 시스템을 만들었습니다",
  },
  {
    sector: "공공",
    name: "공공의 포털과 교육관리",
    note: "공공기관의 포털, 교육관리 시스템, 상담 시스템을 새로 짓고 이어서 유지보수합니다",
  },
  {
    sector: "제조·기업",
    name: "제조와 기업의 기준정보",
    note: "기준정보(MDM)와 구매 프로세스, R&D 통합 관리, 통합운영관리, 사내 교육(LMS)과 모바일 앱을 만들었습니다",
  },
];

export default function SiPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/si")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <nav className="subnav" aria-label="사업 안의 화면">
              <Link href="/si" aria-current="page">
                시스템 통합
              </Link>{" "}
              <Link href="/service">업무 자동화</Link> <Link href="/process">도입 프로세스</Link>
            </nav>
            <p className="t-tail">시스템 통합</p>
            <h1 className="t-title">업무 시스템을 만들고, 끝까지 맡습니다</h1>
            <p className="t-body">
              2023년부터 금융, 공공, 제조의 업무 시스템 {projects.length}건을 수행했습니다
            </p>
          </div>
          <section className="blk">
            <h2 className="t-name">맡는 범위</h2>
            <div className="pans pans-4">
              <article className="pan">
                <span className="t-num hand">01</span>
                <h3 className="t-name">구축</h3>
                <p className="t-small">새 시스템과 차세대 시스템을 짓습니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">02</span>
                <h3 className="t-name">고도화</h3>
                <p className="t-small">쓰고 있는 시스템에 새 기능과 기술을 더합니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">03</span>
                <h3 className="t-name">운영과 유지보수</h3>
                <p className="t-small">지은 뒤에도 남아 운영하고 고칩니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">04</span>
                <h3 className="t-name">모바일 앱과 웹</h3>
                <p className="t-small">앱과 홈페이지, 접근성 개선까지 맡습니다</p>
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
                수행 실적 모두 보기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
