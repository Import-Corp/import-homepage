import type { Metadata } from "next";
import SubNav from "@/components/SubNav";
import PrismEcommerce from "./PrismEcommerce";

export const metadata: Metadata = {
  title: "Prism 이커머스 소개 영상 | 임포트(IMPORT)",
  description:
    "쇼핑몰 재고 파일을 올려 저장하고, 관리표를 채운 뒤, 다음 날 자료로 기준일을 바꾸는 한 사이클을 보여 주는 영상입니다.",
  alternates: { canonical: "/ecommerce" },
  robots: { index: false, follow: true },
};

export default function EcommercePage() {
  return (
    <section className="page">
      <div className="wrap">
        <div className="page-head">
          <SubNav group="prism" current="/ecommerce" />
          <p className="t-tail">Prism</p>
          <h1 className="t-title">이커머스 재고 관리</h1>
          <p className="t-body">
            쇼핑몰 재고 파일을 올려 두면, 날짜만 바꿔도 관리표의 숫자가 따라 바뀝니다
          </p>
        </div>
        <PrismEcommerce />
        <p className="shot-note">실제 제품 화면입니다. 보이는 숫자는 연습용으로 지어낸 것입니다</p>
      </div>
    </section>
  );
}
