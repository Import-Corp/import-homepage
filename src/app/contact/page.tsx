import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/contact")} />
      <section className="ask" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="ask-copy">
            <p className="t-tail">지원</p>
            <h1 className="t-title" id="contact-title">
              문서 한 건으로 <span className="hand">시작</span>합니다
            </h1>
            <p className="t-body">지금 쓰는 양식 하나면 충분합니다</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
