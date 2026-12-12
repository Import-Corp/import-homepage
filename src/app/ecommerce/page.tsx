import type { Metadata } from "next";
import Link from "next/link";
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
          <nav className="subnav" aria-label="제품 안의 화면">
            <Link href="/prism">Prism</Link> <Link href="/logistics">물류 재고 영상</Link>{" "}
            <Link href="/ecommerce" aria-current="page">
              이커머스 재고 영상
            </Link>{" "}
          </nav>
          <p className="t-tail">Prism</p>
          <h1 className="t-title">이커머스 재고 관리</h1>
          <p className="t-body">날짜가 바뀌면 관리표의 숫자가 따라 바뀝니다</p>
        </div>
        <PrismEcommerce />
        <p className="shot-note">연습 파일, 지어낸 값</p>
      </div>
    </section>
  );
}
