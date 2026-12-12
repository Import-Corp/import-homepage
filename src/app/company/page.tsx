import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { facts, milestones, projects, years } from "@/data/projects";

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
                2023년에 세운 뒤, 한 번 일한 고객의 소개로 다음 일을 맡으며 자라 왔습니다.
              </p>
              <p className="co-lead">
                금융과 공공 분야에서 쓰는 업무 프로그램을 만들고, 문서 일을 덜어 주는 제품을
                만듭니다.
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
                <dt>구성원</dt>
                <dd>{facts.members}명</dd>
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
                <p className="t-ask">새 기술을 고객이 하던 일 안으로 들여옵니다</p>
                <p className="t-body">
                  일하는 방식을 바꾸라고 하지 않습니다. 쓰던 문서와 하던 순서는 그대로 두고, 그
                  안으로 새 기술을 가져옵니다
                </p>
              </div>
              <div>
                <p className="t-tail">가려는 곳</p>
                <p className="t-ask">문서로 일하는 회사가, 일하던 그대로 데이터를 갖게 합니다</p>
                <p className="t-body">
                  고객의 일터에서 프로그램을 만들며 배운 것을 제품으로 남깁니다. 쓰는 순간, 문서가
                  회사 데이터가 됩니다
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
                <dt>구성원</dt>
                <dd>
                  {facts.members}
                  <small>명</small>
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
                        .map((item) => (item.via ? `${item.title} (${item.via})` : item.title)),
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
