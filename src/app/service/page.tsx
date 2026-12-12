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
              <Link href="/si">시스템 통합</Link>{" "}
              <Link href="/service" aria-current="page">
                업무 자동화
              </Link>{" "}
              <Link href="/process">도입 프로세스</Link>
            </nav>
            <p className="t-tail">업무 자동화</p>
            <h1 className="t-title">일하는 방식을 바꾸라고 하지 않습니다</h1>
            <p className="t-body">
              쓰던 문서와 하던 순서는 그대로 두고, 그 안으로 새 기술을 들여옵니다
            </p>
            <p className="t-body">그래야 새 기술이 일이 아니라 도움이 됩니다</p>
          </div>
          <ServiceFigures />
          <h2 className="t-name lyr-title">세 층으로 돌아갑니다</h2>
          <ServiceLayers />
          <section className="blk">
            <h2 className="t-name">제품</h2>
            <div className="rows">
              <Link className="row" href="/prism">
                <h3 className="t-name">Prism</h3>
                <p className="t-body">엑셀 양식 그대로 쓰는 워크스페이스 엔진</p>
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
                도입 프로세스 보기
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
