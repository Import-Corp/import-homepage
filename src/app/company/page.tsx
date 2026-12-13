import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { facts, milestones, projects, years } from "@/data/projects";
import { company } from "@/lib/site";

export const metadata = pageMetadata("/company");

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/company")} />
      <section className="page co">
        <div className="wrap">
          <nav className="subnav" aria-label="회사 안의 화면">
            <Link href="/company" aria-current="page">
              회사 소개
            </Link>{" "}
            <Link href="/org">조직</Link> <Link href="/location">오시는 길</Link>
          </nav>
          <section className="co-sec co-two co-first">
            <div className="co-side">
              <p className="t-tail">회사 소개</p>
              <h1 className="co-title">임포트 주식회사</h1>
              <p className="co-lead">
                2023년에 세운 회사입니다. 개발자가 고객 회사 안에 들어가 함께 일하며 프로그램을
                만듭니다.
              </p>
              <p className="co-lead">
                은행, 공공기관, 기업이 날마다 쓰는 프로그램을 만듭니다. 엑셀로 하던 일을 AI가
                도와주는 제품 Prism도 만듭니다.
              </p>
            </div>
            <dl className="co-info">
              <div>
                <dt>회사명</dt>
                <dd>임포트 주식회사 (IMPORT Co., Ltd.)</dd>
              </div>
              <div>
                <dt>대표자</dt>
                <dd>박근영</dd>
              </div>
              <div>
                <dt>설립일</dt>
                <dd>2023년 2월 15일</dd>
              </div>
              <div>
                <dt>주요 사업</dt>
                <dd>시스템 통합, 소프트웨어 개발</dd>
              </div>
              <div>
                <dt>메일</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
              <div>
                <dt>자격</dt>
                <dd>소프트웨어사업자 (컴퓨터 관련 서비스 사업)</dd>
              </div>
              <div>
                <dt>주소</dt>
                <dd>
                  <Link href="/location">서울특별시 강남구 영동대로 602, 6층 티211</Link>
                </dd>
              </div>
            </dl>
          </section>
          <section className="co-sec co-two">
            <div className="co-side">
              <h2 className="co-h2">우리가 하려는 일</h2>
            </div>
            <div className="co-vision">
              <div>
                <p className="t-tail">지금 하는 일</p>
                <p className="t-ask">일하던 방식은 그대로 두고, 일을 더 쉽게 만듭니다</p>
                <p className="t-body">
                  AI 같은 새 기술을 쓰려면 일하는 방식을 통째로 바꿔야 할 때가 많습니다. 우리는 쓰던
                  엑셀 파일과 일하던 순서는 그대로 두고, 그 안에 새 기술을 넣어 드립니다
                </p>
              </div>
              <div>
                <p className="t-tail">가려는 곳</p>
                <p className="t-ask">평소처럼 일하기만 해도, 회사의 기록이 쌓이게 합니다</p>
                <p className="t-body">
                  많은 회사가 엑셀 파일로 일하지만, 그 안의 숫자는 파일 속에 흩어져 있습니다.
                  평소처럼 칸을 채우면 그 내용이 회사 기록으로 모여서, 나중에 찾고 모아 보기 쉽게
                  만들려 합니다
                </p>
              </div>
            </div>
          </section>
          <section className="co-sec co-two">
            <div className="co-side">
              <h2 className="co-h2">숫자로 보는 임포트</h2>
            </div>
            <dl className="cp-stats co-stats">
              <div>
                <dt>설립</dt>
                <dd>{facts.founded}</dd>
              </div>
              <div>
                <dt>맡은 프로젝트</dt>
                <dd>
                  {facts.projects}
                  <small>건</small>
                </dd>
              </div>
              <div>
                <dt>함께한 기관과 기업</dt>
                <dd>
                  {facts.clients}
                  <small>곳</small>
                </dd>
              </div>
              <div>
                <dt>일을 다시 맡긴 곳</dt>
                <dd>
                  {facts.repeat}
                  <small>곳</small>
                </dd>
              </div>
            </dl>
          </section>
          <section className="co-sec co-two">
            <div className="co-side">
              <h2 className="co-h2">회사 연혁</h2>
            </div>
            <ol className="hs">
              {years.map((year, index) => (
                <li key={year} className={index === 0 ? "now" : undefined}>
                  <span className="co-year">{year}</span>
                  <ul>
                    {[
                      ...(milestones[year]?.first ?? []),
                      ...projects
                        .filter((item) => item.year === year)
                        .map(
                          (item) =>
                            `${Number(item.start.slice(5))}월 · ${item.title}${item.via ? ` (${item.via})` : ""}`,
                        ),
                      ...(milestones[year]?.last ?? []),
                    ].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>
    </>
  );
}
