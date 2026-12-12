import LayerMotion from "@/components/LayerMotion";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import ServiceFigures from "@/components/ServiceFigures";
import ServiceLayers from "@/components/ServiceLayers";

export const metadata = pageMetadata("/service");

export default function ServicePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/service")} />
      <LayerMotion />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <nav className="subnav" aria-label="사업 안의 화면">
              <Link href="/development">회사 프로그램 만들기</Link>{" "}
              <Link href="/service" aria-current="page">
                반복적인 일 줄이기
              </Link>{" "}
              <Link href="/process">시작하는 순서</Link>
            </nav>
            <p className="t-tail">반복적인 일 줄이기</p>
            <h1 className="t-title">손으로 옮겨 적던 일을, AI가 대신하게 만듭니다</h1>
            <p className="t-body">
              이 파일의 숫자를 저 파일에 옮겨 적고, 맞는지 하나하나 비교하는 일. 이런 일을 AI가
              대신하게 만듭니다
            </p>
            <p className="t-body">
              쓰던 문서와 일하던 순서는 바꾸지 않습니다. 새로 배울 것이 없어야 바로 도움이 됩니다
            </p>
          </div>
          <ServiceFigures />
          <h2 className="t-name lyr-title">도구, 문서, 회사 기록이 함께 움직입니다</h2>
          <ServiceLayers />
          <section className="blk">
            <h2 className="t-name">제품</h2>
            <div className="rows">
              <Link className="row" href="/prism">
                <h3 className="t-name">Prism</h3>
                <p className="t-body">쓰던 엑셀 파일 그대로 쓰는 우리 제품</p>
              </Link>
            </div>
          </section>
          <section className="blk">
            <h2 className="t-name">다루는 문서</h2>
            <ul className="names names-3">
              <li>엑셀</li>
              <li>한글</li>
              <li>파워포인트</li>
            </ul>
            <div className="btns">
              <Link className="btn btn-main" href="/prism">
                Prism 보기
              </Link>{" "}
              <Link className="btn btn-line" href="/process">
                시작하는 순서 보기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
