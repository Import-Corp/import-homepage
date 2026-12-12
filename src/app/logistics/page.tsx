import type { Metadata } from "next";
import Link from "next/link";
import PrismFilm from "./PrismFilm";

export const metadata: Metadata = {
  title: "Prism 물류 재고 소개 영상 | 임포트(IMPORT)",
  description:
    "협력사에서 받은 재고 파일을 그대로 데이터셋으로 쓰고, 다음 달 파일이 오면 바뀐 칸만 반영하며, 값마다 출처가 남는 흐름을 보여 주는 영상입니다.",
  alternates: { canonical: "/logistics" },
  robots: { index: false, follow: true },
};

export default function LogisticsPage() {
  return (
    <section className="page">
      <div className="wrap">
        <div className="page-head">
          <nav className="subnav" aria-label="제품 안의 화면">
            <Link href="/prism">Prism</Link>{" "}
            <Link href="/logistics" aria-current="page">
              물류 재고 영상
            </Link>{" "}
            <Link href="/ecommerce">이커머스 재고 영상</Link>{" "}
          </nav>
          <p className="t-tail">Prism</p>
          <h1 className="t-title">물류 재고 관리</h1>
          <p className="t-body">
            협력 회사가 보낸 재고 파일을 그대로 올립니다. 다음 달 파일이 오면 바뀐 칸만 반영합니다
          </p>
        </div>
        <PrismFilm />
      </div>
    </section>
  );
}
