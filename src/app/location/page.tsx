import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import CopyAddress from "@/components/CopyAddress";

export const metadata = pageMetadata("/location");

export default function LocationPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/location")} />
      <section className="page co">
        <div className="wrap">
          <nav className="subnav" aria-label="회사 안의 화면">
            <Link href="/company">회사 개요</Link> <Link href="/org">조직</Link>{" "}
            <Link href="/location" aria-current="page">
              오시는 길
            </Link>
          </nav>
          <section className="co-sec co-first">
            <h1 className="co-title">오시는 길</h1>
            <p className="co-lead">9호선 봉은사역 3번 출구 바로 앞입니다</p>
          </section>
          <section className="co-sec co-mapsec">
            <div className="co-mapbox">
              <iframe
                title="임포트 위치 지도"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=서울특별시 강남구 영동대로 602&amp;z=17&amp;hl=ko&amp;output=embed"
              />
            </div>
          </section>
          <section className="co-sec co-two">
            <div className="co-side">
              <h2 className="co-h2">주소</h2>
            </div>
            <div className="co-addr">
              <p className="co-addr-t" id="addr">
                서울특별시 강남구 영동대로 602, 6층 티211
              </p>
              <div className="btns co-links">
                <CopyAddress />{" "}
                <a
                  className="btn btn-line"
                  href="https://map.naver.com/p/search/영동대로 602"
                  target="_blank"
                  rel="noopener"
                >
                  <svg width={20} height={20} viewBox="0 0 18 18" aria-hidden="true">
                    <rect width="18" height="18" rx="4.5" fill="#03c75a" />
                    <path d="M5 4.6h2.6l2.8 4.1V4.6H13v8.8h-2.6L7.6 9.3v4.1H5z" fill="#fff" />
                  </svg>
                  네이버 지도
                </a>{" "}
                <a
                  className="btn btn-line"
                  href="https://map.kakao.com/?q=영동대로 602"
                  target="_blank"
                  rel="noopener"
                >
                  <svg width={20} height={20} viewBox="0 0 18 18" aria-hidden="true">
                    <rect width="18" height="18" rx="4.5" fill="#fee500" />
                    <path
                      d="M9 3.8a3.4 3.4 0 0 0-3.4 3.4c0 2.5 3.4 6.6 3.4 6.6s3.4-4.1 3.4-6.6A3.4 3.4 0 0 0 9 3.8zm0 4.7a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"
                      fill="#191919"
                    />
                  </svg>
                  카카오맵
                </a>
              </div>
              <dl className="co-info">
                <div>
                  <dt>지하철</dt>
                  <dd>9호선 봉은사역 3번 출구 바로 앞</dd>
                </div>
                <div>
                  <dt>찾는 법</dt>
                  <dd>코엑스 사거리 모퉁이, 3번 출구를 나오면 바로 보이는 건물입니다</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
