import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/org");

export default function OrganizationPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/org")} />
      <section className="page co">
        <div className="wrap">
          <nav className="subnav" aria-label="회사 안의 화면">
            <Link href="/company">회사 소개</Link>{" "}
            <Link href="/org" aria-current="page">
              조직
            </Link>{" "}
            <Link href="/location">오시는 길</Link>
          </nav>
          <section className="co-sec co-first">
            <h1 className="co-title">조직</h1>
            <p className="co-lead">
              무엇이 필요한지 듣는 일부터 만드는 일, 새 기술을 연구하는 일까지 우리 직원이 직접
              합니다
            </p>
          </section>
          <section className="co-sec">
            <div
              className="og"
              role="img"
              aria-label="조직도. 대표이사 박근영 아래에 사업 부문과 연구소가 있습니다. 사업 부문은 영업과 시스템 개발, 연구소는 AI 솔루션 개발, 데이터 서비스, 데이터 솔루션 개발을 맡습니다"
            >
              <div className="og-ceo">
                <p className="og-tag">대표</p>
                <b>대표이사</b>
                <span>박근영</span>
              </div>
              <div className="og-areas">
                <div className="og-area og-biz">
                  <div className="og-branch">
                    <b>사업</b>
                  </div>
                  <div className="og-row og-n2">
                    <div className="og-col">
                      <div className="og-dept">영업</div>
                    </div>
                    <div className="og-col">
                      <div className="og-dept">시스템 개발</div>
                    </div>
                  </div>
                </div>
                <div className="og-area og-rnd">
                  <div className="og-branch">
                    <b>연구소</b>
                  </div>
                  <div className="og-row og-n3">
                    <div className="og-col">
                      <div className="og-dept">AI 솔루션 개발</div>
                    </div>
                    <div className="og-col">
                      <div className="og-dept">데이터 서비스</div>
                    </div>
                    <div className="og-col">
                      <div className="og-dept">데이터 솔루션 개발</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
