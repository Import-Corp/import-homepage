import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, prismJsonLd } from "@/lib/seo";
import Link from "next/link";
import SubNav from "@/components/SubNav";
import ProductTour from "@/components/ProductTour";

export const metadata = pageMetadata("/prism");

export default function PrismPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/prism")} />
      <JsonLd data={prismJsonLd} />
      <section className="hero2 pr-hero" aria-labelledby="prism-title">
        <div className="wrap">
          <SubNav group="prism" current="/prism" />
          <p className="t-tail">제품</p>
          <h1 className="t-hero" id="prism-title">
            쓰는 순간, 문서가 <br />
            <span className="hand">회사 데이터</span>가 됩니다
          </h1>
          <div className="hero2-sub">
            <p className="t-body">
              Prism. 하던 엑셀 양식 그대로 일하면, 그 일이 회사 데이터로 쌓입니다
            </p>
            <div className="hero2-act">
              <Link className="btn btn-main" href="/contact">
                도입 상담 받기
              </Link>
            </div>
          </div>
        </div>
        <ProductTour />
      </section>
      <section className="page pr-rest">
        <div className="wrap">
          <section className="blk">
            <h2 className="t-name">지금 단계</h2>
            <p className="t-body pr-stage">
              고객 실증 단계입니다. 국내 벤처캐피탈 고객사 한 곳과 실제 업무 데이터로 실증을
              진행하고 있습니다. ERP 연동부터 제안서 작성, 검토, 제출까지 한 사이클을 완주했고,
              고객사로부터 좋은 반응을 얻었습니다. 고객사 이름은 고객사 요청에 따라 밝히지
              않습니다
            </p>
            <p className="t-body pr-stage">
              엑셀에서 시작했습니다. 앞으로 엑셀뿐 아니라 모든 문서 작업을 지원할 계획입니다
            </p>
          </section>
          <section className="blk">
            <h2 className="t-name">문서를 쓸 때마다 묻던 것들</h2>
            <div className="ask-grid">
              <div className="ask-item">
                <h3 className="t-ask">「이 숫자, 어디서 왔어요?」</h3>
                <p className="t-body">칸마다 답이 붙어 있습니다</p>
              </div>
              <div className="ask-item">
                <h3 className="t-ask">「지난번엔 어떻게 했죠?」</h3>
                <p className="t-body">지난번에 정한 내용이 함께 나옵니다</p>
              </div>
              <div className="ask-item">
                <h3 className="t-ask">「뭐가 바뀌었어요?」</h3>
                <p className="t-body">바뀐 칸만 표시됩니다</p>
              </div>
              <div className="ask-item">
                <h3 className="t-ask">「이대로 내도 돼요?」</h3>
                <p className="t-body">내기 전에 확인할 곳을 모아 보여 줍니다</p>
              </div>
            </div>
          </section>
          <section className="blk">
            <h2 className="t-name">숫자 하나에 붙는 네 가지</h2>
            <div className="pans pans-4">
              <article className="pan">
                <h3 className="t-name hand">출처</h3>
                <p className="t-small">어디서 온 숫자인가</p>
              </article>
              <article className="pan">
                <h3 className="t-name hand">기준일</h3>
                <p className="t-small">언제 기준의 숫자인가</p>
              </article>
              <article className="pan">
                <h3 className="t-name hand">버전</h3>
                <p className="t-small">몇 번 바뀐 숫자인가</p>
              </article>
              <article className="pan">
                <h3 className="t-name hand">판단</h3>
                <p className="t-small">누가 확인했는가</p>
              </article>
            </div>
          </section>
          <section className="blk">
            <h2 className="t-name">하는 일</h2>
            <div className="pans pans-4">
              <article className="pan">
                <span className="t-num hand">01</span>
                <h3 className="t-name">빈 표 한 번에 채우기</h3>
                <p className="t-small">회사에 모아 둔 자료에서 골라, 빈 표를 한 번에 채웁니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">02</span>
                <h3 className="t-name">어디서 왔는지 남기기</h3>
                <p className="t-small">숫자마다 어디서 왔는지, 누가 확인했는지 남습니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">03</span>
                <h3 className="t-name">바뀐 곳 찾기</h3>
                <p className="t-small">바뀐 칸과 빠뜨린 곳을 파일로 내려받기 전에 알려 줍니다</p>
              </article>
              <article className="pan">
                <span className="t-num hand">04</span>
                <h3 className="t-name">말로 부탁하기</h3>
                <p className="t-small">말로 부탁하면 Prism이 할 일을 찾아 미리 적어 둡니다</p>
              </article>
            </div>
          </section>
          <section className="blk">
            <h2 className="t-name">쓰던 것은 그대로</h2>
            <div className="rows">
              <div className="row">
                <h3 className="t-name">쓸수록 쌓입니다</h3>
                <p className="t-body">한 번 확인한 숫자는 다음 문서에서 다시 쓸 수 있습니다</p>
              </div>
              <div className="row">
                <h3 className="t-name">회사 프로그램은 그대로</h3>
                <p className="t-body">회사 관리 프로그램(ERP)에 있는 원래 기록은 건드리지 않고, 문서의 숫자와 연결합니다</p>
              </div>
              <div className="row">
                <h3 className="t-name">파일도 그대로</h3>
                <p className="t-body">엑셀, 한글, 파워포인트 파일을 쓰던 모양 그대로 엽니다</p>
              </div>
              <div className="row">
                <h3 className="t-name">AI는 미리 적어 두기까지</h3>
                <p className="t-body">AI가 적어 둔 것을 사람이 보고 정합니다</p>
              </div>
            </div>
            <div className="btns">
              <Link className="btn btn-main" href="/process">
                시작하는 순서 보기
              </Link>{" "}
              <Link className="btn btn-line" href="/contact">
                도입 상담 받기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
