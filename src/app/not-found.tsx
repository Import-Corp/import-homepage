import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다 | 임포트(IMPORT)" };

export default function NotFound() {
  return (
    <section className="page co">
      <div className="wrap">
        <section className="co-sec co-first">
          <h1 className="co-title">페이지를 찾을 수 없습니다</h1>
          <p className="co-lead">주소가 바뀌었거나 없는 페이지입니다</p>
          <div className="btns" style={{ marginTop: 32 }}>
            <Link className="btn btn-main" href="/">
              처음으로
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
