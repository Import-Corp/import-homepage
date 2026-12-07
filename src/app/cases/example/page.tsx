import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import LayerStage from "@/components/LayerStage";

export const metadata = pageMetadata("/cases/example");

export default function CaseExamplePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/cases/example")} />
      <section className="stage">
        <div className="wrap">
          <LayerStage />
          <div className="panels">
            <section className="blk blk-head">
              <nav className="subnav" aria-label="고객 사례 안의 화면">
                <Link href="/cases">사례 목록</Link>
              </nav>
              <p className="t-tail">
                고객 사례 <span className="tag">예시</span>
              </p>
              <h1 className="t-title">출자사업 제안서 한 건에서 시작했습니다</h1>
              <dl className="facts facts-wide">
                <dt>회사</dt>
                <dd>A 운용사</dd>
                <dt>업종</dt>
                <dd>자산운용</dd>
                <dt>제품</dt>
                <dd>Prism</dd>
                <dt>문서</dt>
                <dd>출자사업 제안서</dd>
              </dl>
            </section>
            <section className="blk">
              <h2 className="t-name">문제</h2>
              <p className="t-body">
                기관마다 양식이 달라 담당자가 문서마다 값을 따로 채웠습니다. 같은 펀드의 값이
                문서마다 달라지고, 어느 값이 맞는지는 그 문서를 쓴 사람만 알았습니다
              </p>
            </section>
            <section className="blk">
              <h2 className="t-name">해결</h2>
              <p className="t-body">
                받은 양식을 그대로 열고, 빈 표를 회사 데이터에서 골라 채웠습니다. 값마다 출처가
                남고, 검토자는 셀을 눌러 어디서 온 값인지 보았습니다
              </p>
            </section>
            <section className="blk">
              <h2 className="t-name">성과</h2>
              <p className="t-body">
                이번에 확인한 값이 회사 데이터로 남아 다음 제안서는 거기서 시작했습니다
              </p>
            </section>
            <section className="blk">
              <h2 className="t-name">담당자의 말</h2>
              <div className="slot">담당자의 말이 들어갈 자리</div>
              <div className="btns">
                <Link className="btn btn-main" href="/contact">
                  문의하기
                </Link>{" "}
                <Link className="btn btn-line" href="/cases">
                  사례 목록 보기
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
