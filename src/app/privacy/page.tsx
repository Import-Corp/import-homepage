import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/privacy")} />
      <section className="page">
        <div className="wrap prose">
          <div className="page-head">
            <p className="t-tail">초안, 사업자 정보 확정 뒤 작성</p>
            <h1 className="t-title">개인정보처리방침</h1>
          </div>
          <section className="blk">
            <h2 className="t-name">수집하는 항목</h2>
            <p className="t-body">이름, 회사, 이메일, 문의 내용</p>
          </section>
          <section className="blk">
            <h2 className="t-name">이용 목적</h2>
            <p className="t-body">문의 답변</p>
          </section>
          <section className="blk">
            <h2 className="t-name">보관 기간</h2>
            <p className="t-body">[확정 필요]</p>
          </section>
          <section className="blk">
            <h2 className="t-name">제3자 제공과 처리 위탁</h2>
            <p className="t-body">[확정 필요]</p>
          </section>
          <section className="blk">
            <h2 className="t-name">파기 절차와 방법</h2>
            <p className="t-body">[확정 필요]</p>
          </section>
          <section className="blk">
            <h2 className="t-name">정보주체의 권리</h2>
            <p className="t-body">[확정 필요]</p>
          </section>
          <section className="blk">
            <h2 className="t-name">개인정보 보호책임자</h2>
            <p className="t-body">[이름, 연락처]</p>
          </section>
          <section className="blk">
            <h2 className="t-name">시행일</h2>
            <p className="t-body">[날짜]</p>
          </section>
        </div>
      </section>
    </>
  );
}
