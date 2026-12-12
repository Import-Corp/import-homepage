import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/process");

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/process")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <nav className="subnav" aria-label="사업 안의 화면">
              <Link href="/si">업무 시스템 개발</Link> <Link href="/service">업무 자동화</Link>{" "}
              <Link href="/process" aria-current="page">
                도입 순서
              </Link>
            </nav>
            <p className="t-tail">도입 순서</p>
            <h1 className="t-title">하던 방식 그대로 시작합니다</h1>
            <p className="t-body">새로 배울 일을 만들지 않습니다. 지금 쓰는 문서에서 시작합니다</p>
          </div>
          <ol className="flow" aria-label="도입 네 단계">
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">01</span>
              <h2 className="flow-name">상담</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>업무와 문서를 함께 봅니다</dd>
                <dt>준비하실 것</dt>
                <dd>지금 쓰는 양식 하나</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">02</span>
              <h2 className="flow-name">연결</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>양식을 열고 회사 데이터에 잇습니다</dd>
                <dt>준비하실 것</dt>
                <dd>그 일을 직접 하시는 한두 분</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">03</span>
              <h2 className="flow-name">사용</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>쓰는 동안 함께 고칩니다</dd>
                <dt>준비하실 것</dt>
                <dd>써 보신 의견</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">04</span>
              <h2 className="flow-name">관리</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>바뀌는 양식을 따라갑니다</dd>
                <dt>준비하실 것</dt>
                <dd>바뀐 양식</dd>
              </dl>
            </li>
          </ol>
          <section className="blk">
            <h2 className="t-name">약속</h2>
            <div className="rows">
              <div className="row">
                <h3 className="t-name">한 건으로 시작</h3>
                <p className="t-body">첫 문서를 함께 완성하고, 결과를 본 뒤 다음을 정합니다</p>
              </div>
              <div className="row">
                <h3 className="t-name">데이터는 고객의 것</h3>
                <p className="t-body">쓰면서 생기는 모든 데이터는 고객 회사의 것입니다</p>
              </div>
            </div>
            <div className="btns">
              <Link className="btn btn-main" href="/contact">
                문의하기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
