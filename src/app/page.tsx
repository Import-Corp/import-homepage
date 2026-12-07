import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import ProductTour from "@/components/ProductTour";
import ServiceFigures from "@/components/ServiceFigures";
import CaseHighlights from "@/components/CaseHighlights";
import { cases } from "@/data/cases";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <section className="hero2" aria-labelledby="hero-title">
        <div className="wrap">
          <h1 className="t-hero" id="hero-title">
            쓰는 순간, 문서가 <br />
            <span className="hand">회사 데이터</span>가 됩니다
          </h1>
          <div className="hero2-sub">
            <p className="t-body">하던 엑셀 양식 그대로 일하면, 그 일이 회사 데이터로 쌓입니다</p>
            <div className="hero2-act">
              <Link className="lnk" href="/service">
                서비스 보기
                <svg
                  className="ic"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>{" "}
              <Link className="btn btn-main" href="/contact">
                도입 상담 받기
              </Link>
            </div>
          </div>
        </div>
        <ProductTour />
      </section>
      <section className="m-sec" aria-labelledby="m-do">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">하는 일</p>
              <h2 className="t-title" id="m-do">
                일하는 방식을 바꾸라고 하지 않습니다
              </h2>
              <p className="t-body">새 기술을 고객이 하던 일 안으로 가져옵니다</p>
            </div>
            <Link className="lnk" href="/service">
              서비스 개요 보기
              <svg
                className="ic"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
          <ServiceFigures />
        </div>
      </section>
      <section className="m-sec" aria-labelledby="m-prism">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">제품</p>
              <h2 className="t-title" id="m-prism">
                우리가 만든 제품, Prism
              </h2>
              <p className="t-body">
                엑셀 양식 그대로 쓰는 워크스페이스 엔진. 문서의 값마다 넷이 남습니다
              </p>
            </div>
            <Link className="lnk" href="/prism">
              Prism 보기
              <svg
                className="ic"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
          <div className="pans pans-4 up">
            <article className="pan">
              <h3 className="t-name hand">출처</h3>
              <p className="t-small">어디서 온 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">기준일</h3>
              <p className="t-small">언제의 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">버전</h3>
              <p className="t-small">몇 번째로 바뀐 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">판단</h3>
              <p className="t-small">누가 확인했는가</p>
            </article>
          </div>
        </div>
      </section>
      <section className="m-sec" aria-labelledby="m-flow">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">도입 프로세스</p>
              <h2 className="t-title" id="m-flow">
                하던 방식 그대로 시작합니다
              </h2>
              <p className="t-body">새 업무를 요구하지 않습니다. 지금 쓰는 문서에서 시작합니다</p>
            </div>
            <Link className="lnk" href="/process">
              도입 프로세스 보기
              <svg
                className="ic"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
          <ol className="flow up" aria-label="도입 네 단계">
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" />
              <span className="t-num">01</span>
              <h3 className="flow-name">상담</h3>
              <p className="t-body">업무와 문서를 함께 봅니다</p>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" />
              <span className="t-num">02</span>
              <h3 className="flow-name">구축</h3>
              <p className="t-body">양식을 열고 회사 데이터에 잇습니다</p>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" />
              <span className="t-num">03</span>
              <h3 className="flow-name">운영</h3>
              <p className="t-body">쓰는 동안 함께 고칩니다</p>
            </li>
            <li className="flow-step">
              <span className="flow-dot" aria-hidden="true" />
              <span className="t-num">04</span>
              <h3 className="flow-name">유지보수</h3>
              <p className="t-body">바뀌는 양식을 따라갑니다</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="asks up" aria-labelledby="asks-title">
        <div className="wrap">
          <h2 className="t-title" id="asks-title">
            고객의 업무 안에서, 끝까지 해결합니다
          </h2>
          <div className="ask-grid">
            <div className="ask-item">
              <h3 className="t-ask">요구사항만 받아 적지 않습니다</h3>
              <p className="t-body">실제 업무에서 문제를 찾습니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">정해진 범위에서 멈추지 않습니다</h3>
              <p className="t-body">업무가 풀릴 때까지 고칩니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">납품하고 떠나지 않습니다</h3>
              <p className="t-body">쓰이고 자리 잡을 때까지 함께합니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">고객의 데이터를 가져가지 않습니다</h3>
              <p className="t-body">데이터는 언제나 고객의 것입니다</p>
            </div>
          </div>
        </div>
      </section>
      {cases.length > 0 && (
        <section className="m-sec" aria-labelledby="m-case">
          <div className="wrap">
            <div className="m-head up">
              <div>
                <p className="t-tail">고객 사례</p>
                <h2 className="t-title" id="m-case">
                  먼저 쓴 회사가 대신 말합니다
                </h2>
                <p className="t-body">도입한 회사와 그 회사에서 달라진 일을 모았습니다</p>
              </div>
              <Link className="lnk" href="/cases">
                모든 사례 보기
                <svg
                  className="ic"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </div>
            <CaseHighlights />
          </div>
        </section>
      )}
      <section className="m-cta" aria-labelledby="m-cta">
        <div className="wrap up">
          <h2 className="t-title" id="m-cta">
            업무 하나로 시작합니다
          </h2>
          <p className="t-body">
            지금 쓰는 양식 하나면 됩니다. 첫 문서를 함께 완성하고, 결과를 본 뒤 다음을 정합니다
          </p>
          <Link className="btn btn-main" href="/contact">
            도입 상담 받기
          </Link>
        </div>
      </section>
    </>
  );
}
