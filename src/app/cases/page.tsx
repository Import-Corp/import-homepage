import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import CaseList from "@/components/CaseList";
import { cases } from "@/data/cases";

export const metadata = pageMetadata("/cases");

export default function CasesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/cases")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <p className="t-tail">고객 사례</p>
            <h1 className="t-title">
              {cases.length ? "먼저 쓴 회사가 대신 말합니다" : "고객 사례를 준비하고 있습니다"}
            </h1>
            <p className="t-body">
              {cases.length
                ? "도입한 회사와 그 회사에서 달라진 일을 모았습니다"
                : "공개할 수 있는 사례부터 차례로 올립니다"}
            </p>
          </div>
          {cases.length ? (
            <CaseList />
          ) : (
            <div className="btns" style={{ marginTop: 32 }}>
              <Link className="btn btn-main" href="/contact">
                도입 상담 받기
              </Link>{" "}
              <Link className="btn btn-line" href="/prism">
                Prism 보기
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
