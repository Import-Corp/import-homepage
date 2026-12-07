export default function PrismScreen() {
  return (
    <div
      className="shot"
      role="img"
      aria-label="Prism 화면. 엑셀 양식의 펀드 현황 표가 회사 데이터로 채워져 있고, 고른 셀의 출처와 Prism 창의 초안이 떠 있음"
    >
      <div className="app" aria-hidden="true">
        <div className="a-top">
          <div className="a-brand">
            <span className="a-logo">
              <svg
                className="ic"
                width={18}
                height={18}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M8 13h2" />
                <path d="M14 13h2" />
                <path d="M8 17h2" />
                <path d="M14 17h2" />
              </svg>
            </span>
            <b>워크스페이스 엔진</b>
          </div>
          <span className="a-sep" />{" "}
          <span className="a-ws">
            IMPORT 운용
            <svg
              className="ic"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>{" "}
          <span className="a-file">2026 출자사업 제안서</span>{" "}
          <span className="a-saved">버전 3</span> <span className="a-sep" />{" "}
          <span className="a-ibtn">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7v6h6" />
              <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
            </svg>
          </span>
          <span className="a-ibtn off">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 7v6h-6" />
              <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
            </svg>
          </span>{" "}
          <span className="a-grow" />{" "}
          <span className="a-who">
            <i style={{ background: "#1971c2" }}>김</i>
            <i style={{ background: "#c92a5e" }}>박</i>
          </span>{" "}
          <span className="a-btn">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
            </svg>
            문서 열기
          </span>{" "}
          <span className="a-btn">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="7" height="7" x="3" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="14" rx="1" />
              <rect width="7" height="7" x="3" y="14" rx="1" />
            </svg>
            앱<i className="a-new" />
          </span>{" "}
          <span className="a-btn">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
              <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
              <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            </svg>
            층으로 보기
          </span>{" "}
          <span className="a-btn a-main">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <path d="m7 10 5 5 5-5" />
              <path d="M12 15V3" />
            </svg>
            엑셀로 내려받기
          </span>
        </div>
        <div className="a-fx">
          <span className="a-addr">F5</span>
          <span className="a-fxm">fx</span>
          <span className="a-val">9.8</span>
        </div>
        <div className="a-line">
          <span className="a-ok">
            <svg
              className="ic"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <span>30셀을 채웠습니다</span>
          <span className="a-lnk">실행 취소</span>
          <span className="a-grow" />
          <span className="a-chip">확인할 것 3</span>
        </div>
        <div className="a-sheet">
          <div
            className="a-grid"
            style={{
              gridTemplateColumns:
                "40px 220px 110px 110px 110px 110px 90px 82px 82px 82px 82px 82px 82px",
            }}
          >
            <div className="g-corner" />
            <div className="g-col">A</div>
            <div className="g-col">B</div>
            <div className="g-col">C</div>
            <div className="g-col">D</div>
            <div className="g-col">E</div>
            <div className="g-col g-on">F</div>
            <div className="g-col">G</div>
            <div className="g-col">H</div>
            <div className="g-col">I</div>
            <div className="g-col">J</div>
            <div className="g-col">K</div>
            <div className="g-col">L</div>
            <div className="g-row">1</div>
            <div className="g-cell g-title">운용 중 펀드 현황</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">2</div>
            <div className="g-cell g-note">(단위: 억원, %)</div>
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-cell g-note" />
            <div className="g-row">3</div>
            <div className="g-cell g-head">펀드명</div>
            <div className="g-cell g-head">결성일</div>
            <div className="g-cell g-head">약정총액</div>
            <div className="g-cell g-head">납입총액</div>
            <div className="g-cell g-head">투자잔액</div>
            <div className="g-cell g-head">IRR</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">4</div>
            <div className="g-cell">성장 1호 투자조합</div>
            <div className="g-cell g-num">2019-03-15</div>
            <div className="g-cell g-num">1,200</div>
            <div className="g-cell g-num">1,200</div>
            <div className="g-cell g-num">640</div>
            <div className="g-cell g-num">12.4</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row g-on">5</div>
            <div className="g-cell">성장 2호 투자조합</div>
            <div className="g-cell g-num">2020-11-02</div>
            <div className="g-cell g-num">1,850</div>
            <div className="g-cell g-num">1,620</div>
            <div className="g-cell g-num">1,105</div>
            <div className="g-cell g-num">9.8</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">6</div>
            <div className="g-cell">세컨더리 1호 펀드</div>
            <div className="g-cell g-num">2021-06-30</div>
            <div className="g-cell g-num">900</div>
            <div className="g-cell g-num g-hand">855</div>
            <div className="g-cell g-num">710</div>
            <div className="g-cell g-num">14.1</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">7</div>
            <div className="g-cell">스케일업 펀드</div>
            <div className="g-cell g-num">2022-09-19</div>
            <div className="g-cell g-num">2,400</div>
            <div className="g-cell g-num">1,680</div>
            <div className="g-cell g-num">1,512</div>
            <div className="g-cell g-num">7.3</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">8</div>
            <div className="g-cell">그로스 3호 투자조합</div>
            <div className="g-cell g-num">2024-01-08</div>
            <div className="g-cell g-num">3,000</div>
            <div className="g-cell g-num">1,200</div>
            <div className="g-cell g-num">1,164</div>
            <div className="g-cell g-num">4.6</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">9</div>
            <div className="g-cell">바이아웃 1호 펀드</div>
            <div className="g-cell g-num">2025-04-21</div>
            <div className="g-cell g-num">1,500</div>
            <div className="g-cell g-num">450</div>
            <div className="g-cell g-num">441</div>
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">10</div>
            <div className="g-cell g-sum">합계</div>
            <div className="g-cell g-num g-sum" />
            <div className="g-cell g-num g-sum">10,850</div>
            <div className="g-cell g-num g-sum">7,005</div>
            <div className="g-cell g-num g-sum">5,572</div>
            <div className="g-cell g-num g-sum" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-cell g-num" />
            <div className="g-row">11</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">12</div>
            <div className="g-cell g-title">핵심운용인력</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">13</div>
            <div className="g-cell g-head">성명</div>
            <div className="g-cell g-head">직위</div>
            <div className="g-cell g-head">경력(년)</div>
            <div className="g-cell g-head">담당 펀드</div>
            <div className="g-cell g-head" />
            <div className="g-cell g-head" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">14</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">15</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">16</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">17</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">18</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">19</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">20</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">21</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-row">22</div>
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
            <div className="g-cell" />
          </div>
          <div
            className="a-range"
            style={{ left: "40px", top: "108px", width: "750px", height: "168px" }}
          />
          <div
            className="a-gap"
            style={{ left: "40px", top: "388px", width: "550px", height: "112px" }}
          />
          <div
            className="a-sel"
            style={{ left: "700px", top: "136px", width: "90px", height: "28px" }}
          />
          <div className="a-label" style={{ left: "554px", top: "48px" }}>
            <svg
              className="ic"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
              <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
              <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            </svg>
            <b>운용 중 펀드</b>
            <span className="a-label-chip">
              <svg
                className="ic"
                width={13}
                height={13}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
              </svg>
              2026-06-30
            </span>
          </div>
          <div className="a-label a-none" style={{ left: "472px", top: "328px" }}>
            <svg
              className="ic"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5V19A9 3 0 0 0 21 19V5" />
              <path d="M3 12A9 3 0 0 0 21 12" />
            </svg>
            <b>데이터셋 없음</b>
          </div>
          <div className="a-pop" style={{ left: "802px", top: "128px" }}>
            <div className="a-pop-head">
              <span className="a-big">9.8</span>
              <span className="a-mono">F5</span>
              <span className="a-grow" />
              <svg
                className="ic"
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </div>
            <div className="a-kv">
              <span>무엇에서</span>
              <span className="a-evid">
                <svg
                  className="ic"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                  <path d="M3 12A9 3 0 0 0 21 12" />
                </svg>
                펀드 성과
              </span>
            </div>
            <div className="a-kv">
              <span>데이터셋</span>
              <span>운용 중 펀드, 버전 7</span>
            </div>
            <div className="a-kv">
              <span>기준일</span>
              <span className="a-evid">
                <svg
                  className="ic"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                </svg>
                2026-06-30
              </span>
            </div>
            <div className="a-kv">
              <span>판단</span>
              <span className="a-hand">
                <svg
                  className="ic"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                판단 완료
              </span>
            </div>
          </div>
          <div className="a-chat">
            <div className="a-chat-head">
              <img src="/prism-mark.svg" alt="" width={24} height={24} />
              <b>Prism</b>
              <span className="a-grow" />
              <svg
                className="ic"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
              </svg>
              <svg
                className="ic"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </div>
            <div className="a-bubble">빈 표를 회사 데이터로 채워 줘</div>
            <div className="a-sent">
              <svg
                className="ic"
                width={13}
                height={13}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
              <b>핵심운용인력</b>보낸 것
            </div>
            <div className="a-card">
              <div className="a-card-head">
                <img src="/prism-mark.svg" alt="" width={20} height={20} />
                <b>빈 표 1개 채우기</b>
                <span className="a-grow" />
                <span className="a-draft">초안</span>
              </div>
              <div className="a-kv">
                <span>표</span>
                <span>핵심운용인력, A14부터</span>
              </div>
              <div className="a-kv">
                <span>데이터셋</span>
                <span className="a-evid">
                  <svg
                    className="ic"
                    width={13}
                    height={13}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                    <path d="M3 12A9 3 0 0 0 21 12" />
                  </svg>
                  운용 인력, 버전 4
                </span>
              </div>
              <div className="a-card-foot">
                <span className="a-btn a-main">이대로 하기</span>
                <span className="a-btn">빼기</span>
                <span className="a-grow" />
                <span className="a-lnk2">다시 보내기</span>
              </div>
            </div>
            <div className="a-reply">
              <span>말로 청하기</span>
              <span className="a-grow" />
              <svg
                className="ic"
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
              <span className="a-send">
                <svg
                  className="ic"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 7-7 7 7" />
                  <path d="M12 19V5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
        <div className="a-foot">
          <span className="a-tab on">
            펀드 현황
            <i />
          </span>
          <span className="a-tab">
            투자 실적
            <i />
          </span>
          <span className="a-tab">
            조직 현황
            <i className="warn" />
          </span>
          <span className="a-dsbtn">
            <svg
              className="ic"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5V19A9 3 0 0 0 21 19V5" />
              <path d="M3 12A9 3 0 0 0 21 12" />
            </svg>
            데이터셋 3
          </span>
          <span className="a-grow" />
          <span>준비</span>
          <span className="a-zoom">
            <svg
              className="ic"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            100%
          </span>
        </div>
      </div>
    </div>
  );
}
