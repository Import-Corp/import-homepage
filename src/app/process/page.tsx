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
              <Link href="/development">회사 프로그램 만들기</Link>{" "}
              <Link href="/service">반복적인 일 줄이기</Link>{" "}
              <Link href="/process" aria-current="page">
                시작하는 순서
              </Link>
            </nav>
            <p className="t-tail">시작하는 순서</p>
            <h1 className="t-title">일하던 방식 그대로 시작합니다</h1>
            <p className="t-body">새로 배울 것이 없습니다. 지금 쓰는 엑셀 파일 하나로 시작합니다</p>
          </div>
          <ol className="flow" aria-label="시작하는 네 단계">
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">01</span>
              <h2 className="flow-name">함께 보기</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>어떤 일을 어떤 파일로 하시는지 함께 봅니다</dd>
                <dt>준비하실 것</dt>
                <dd>지금 쓰는 엑셀 파일 하나</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">02</span>
              <h2 className="flow-name">연결하기</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>그 파일을 회사의 다른 자료와 연결해, 숫자가 자동으로 들어오게 합니다</dd>
                <dt>준비하실 것</dt>
                <dd>그 일을 직접 하시는 한두 분</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">03</span>
              <h2 className="flow-name">써 보기</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>쓰시는 것을 보며 불편한 곳을 고칩니다</dd>
                <dt>준비하실 것</dt>
                <dd>써 보신 의견</dd>
              </dl>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" /> <span className="t-num">04</span>
              <h2 className="flow-name">관리하기</h2>
              <dl className="flow-facts">
                <dt>우리가 하는 일</dt>
                <dd>파일의 모양이 바뀌면 거기에 맞춰 고칩니다</dd>
                <dt>준비하실 것</dt>
                <dd>바뀐 파일</dd>
              </dl>
            </li>
          </ol>
          <section className="blk">
            <h2 className="t-name">약속</h2>
            <div className="rows">
              <div className="row">
                <h3 className="t-name">파일 하나로 시작</h3>
                <p className="t-body">
                  첫 파일을 함께 끝까지 해 보고, 결과를 보신 뒤 다음을 정합니다
                </p>
              </div>
              <div className="row">
                <h3 className="t-name">자료는 고객의 것</h3>
                <p className="t-body">
                  쓰면서 쌓이는 모든 자료는 고객 회사의 것입니다. 우리가 가져가지 않습니다
                </p>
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
