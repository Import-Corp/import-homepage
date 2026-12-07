import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CaseList from "@/components/CaseList";

export const metadata = pageMetadata("/cases");

export default function CasesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/cases")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <p className="t-tail">
              고객 사례 <span className="tag">예시</span>
            </p>
            <h1 className="t-title">먼저 쓴 회사가 대신 말합니다</h1>
            <p className="t-body">도입한 회사와 그 회사에서 달라진 일을 모았습니다</p>
          </div>
          <CaseList />
        </div>
      </section>
    </>
  );
}
