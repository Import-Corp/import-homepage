import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import ContactSheet from "@/components/ContactSheet";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/contact")} />
      <section className="ask sq" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="ask-copy">
            <p className="t-tail">지원</p>
            <h1 className="t-title" id="contact-title">
              어떤 <span className="hand">문서</span>로
              <br />
              일하고 계신가요
            </h1>
            <p className="t-body">
              쓰시는 양식과 궁금한 점을 알려 주세요.
              <br />
              담당자가 직접 답해 드립니다
            </p>
          </div>
          <ContactSheet />
        </div>
      </section>
    </>
  );
}
