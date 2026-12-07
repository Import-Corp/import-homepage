import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/company");

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/company")} />
      <section className="page co">
        <div className="wrap">
          <nav className="subnav" aria-label="회사 안의 화면">
            <Link href="/company" aria-current="page">
              회사 개요
            </Link>{" "}
            <Link href="/org">조직</Link> <Link href="/location">오시는 길</Link>
          </nav>
          <section className="co-sec co-two co-first">
            <div className="co-side">
              <p className="t-tail">회사 개요</p>
              <h1 className="co-title">임포트 주식회사</h1>
              <p className="co-lead">
                2023년 설립 이후 소개로 이어진 프로젝트를 맡으며 성장해 왔습니다.
              </p>
              <p className="co-lead">
                금융과 공공의 업무 시스템을 만들고, 문서 업무를 위한 제품을 만듭니다.
              </p>
            </div>
            <dl className="co-info">
              <div>
                <dt>회사명</dt>
                <dd>임포트 주식회사 (IMPORT Co., Ltd.)</dd>
              </div>
              <div>
                <dt>대표자</dt>
                <dd>박근영</dd>
              </div>
              <div>
                <dt>설립일</dt>
                <dd>2023년 2월 15일</dd>
              </div>
              <div>
                <dt>주요 사업</dt>
                <dd>시스템 통합, 소프트웨어 개발</dd>
              </div>
              <div>
                <dt>구성원</dt>
                <dd>11명</dd>
              </div>
              <div>
                <dt>자격</dt>
                <dd>소프트웨어사업자 (컴퓨터 관련 서비스 사업)</dd>
              </div>
              <div>
                <dt>주소</dt>
                <dd>
                  <Link href="/location">서울특별시 강남구 영동대로 602, 6층 티211</Link>
                </dd>
              </div>
            </dl>
          </section>
          <section className="co-sec co-two">
            <div className="co-side">
              <h2 className="co-h2">회사 연혁</h2>
            </div>
            <ol className="hs">
              <li className="now">
                <span className="co-year">2026</span>
                <ul>
                  <li>워크스페이스 엔진 Prism 출시</li>
                  <li>IMM 자산운용사 AI 및 Admin 회계 시스템 개발 (겟스마트에이아이)</li>
                  <li>소방안전원 시스템 유지보수</li>
                  <li>에코비트 통합운영관리 시스템 용역 (겟스마트에이아이)</li>
                  <li>삼성SDS LMS 개발 고도화 용역 (겟스마트에이아이)</li>
                  <li>코리안리재보험 솔로몬시스템 고도화 용역</li>
                  <li>에코비트 프로젝트 1, 2차 (겟스마트에이아이)</li>
                </ul>
              </li>
              <li>
                <span className="co-year">2025</span>
                <ul>
                  <li>{"Jeisys 메디칼 LMS & Webinars"}</li>
                  <li>하나캐피탈 앱웹 접근성 강화 및 개선 사업</li>
                  <li>KB손해보험 장기 GA TM 하이브리드 세일즈 시스템 구축</li>
                  <li>{"소방안전원 교육관리 시스템 & 포탈 차세대 구축"}</li>
                  <li>흥국생명 방카슈랑스 시스템 운영</li>
                  <li>SK 온 MDM NPP(MRO) 고도화, PP 기준정보 내재화</li>
                </ul>
              </li>
              <li>
                <span className="co-year">2024</span>
                <ul>
                  <li>국가과학기술인력개발원 알파캠퍼스 시스템 고도화 사업</li>
                  <li>SK 온 Infra 구매 프로세스 개선(Bi-on)</li>
                  <li>삼성화재 TM 미러링 방식 전자청약 시스템 구축</li>
                  <li>{"현대트랜시스 R&D 통합 관리 플랫폼 구축"}</li>
                  <li>롯데손해보험 보이는 TM(TM Mirroring) 시스템 구축</li>
                </ul>
              </li>
              <li>
                <span className="co-year">2023</span>
                <ul>
                  <li>OCEAN-H 확산구축 및 BiOK 고도화</li>
                  <li>㈜교원 N 구몬 앱 개발</li>
                  <li>한국교직원공제회 모바일 APP 구축 및 홈페이지 개발</li>
                  <li>신한은행 기업비대면 추가 DT 과제</li>
                  <li>서울외국인주민지원센터 포탈 고도화 및 유지보수</li>
                  <li>서울외국인주민지원센터 상담시스템 고도화 및 유지보수</li>
                  <li>임포트 주식회사 법인 설립</li>
                </ul>
              </li>
            </ol>
          </section>
        </div>
      </section>
    </>
  );
}
