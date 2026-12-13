import { company } from "@/lib/site";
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
            <p className="t-tail">문의하기</p>
            <h1 className="t-title" id="contact-title">
              어떤 <span className="hand">일</span>이
              <br />
              불편하신가요
            </h1>
            <p className="t-body">
              만들고 싶은 프로그램이나 지금 쓰는 엑셀 파일을 알려 주세요.
              <br />
              담당자가 직접 답해 드립니다
            </p>
            <p className="t-small ask-tel">
              전화로 물어보셔도 됩니다. <a href={`tel:${company.phone}`}>{company.phone}</a>
            </p>
            <p className="t-small ask-tel ask-mail">
              메일 <a href={`mailto:${company.email}`}>{company.email}</a>
              <br />
              개발 문의 <a href={`mailto:${company.devEmail}`}>{company.devEmail}</a>
            </p>
          </div>
          <ContactSheet />
        </div>
      </section>
    </>
  );
}
