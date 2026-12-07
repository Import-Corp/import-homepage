export default function ServiceLayers() {
  return (
    <section className="lyr" aria-label="세 층">
      <svg
        className="pic pic-3"
        viewBox="0 0 650 836"
        role="img"
        aria-label="세 층 그림. 위는 앱 유리 판, 가운데는 엑셀 양식의 워크스페이스, 아래는 관계망이 그려진 회사 데이터 판. 앱의 도구가 셀의 확인으로, 확인된 값이 회사 데이터로 이어짐"
      >
        <defs>
          <radialGradient id="l3-pool">
            <stop offset="0" stopColor="#1b1f26" />
            <stop offset="1" stopColor="#0f1115" />
          </radialGradient>
          <filter id="l3-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="l3-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <ellipse cx="325" cy="430" rx="325" ry="400" fill="url(#l3-pool)" />
        <g className="l3 l3-carbon">
          <g transform="translate(0 12) matrix(0.809 -0.32 0.588 0.441 4 648)">
            <rect width="520" height="374" rx="20" fill="#151f45" />
          </g>
          <g transform="matrix(0.809 -0.32 0.588 0.441 4 648)">
            <rect
              width="520"
              height="374"
              rx="20"
              fill="none"
              stroke="#4f7cff"
              strokeWidth="6"
              opacity=".6"
              filter="url(#l3-glow)"
            />
            <rect
              width="520"
              height="374"
              rx="20"
              fill="#1f2e63"
              stroke="#a9c0f2"
              strokeOpacity=".55"
              strokeWidth="1.5"
            />
            <g className="l3-net">
              <path
                d="M58 226L90 110M90 110L200 62M200 62L340 56M340 56L436 122M436 122L470 236M470 236L386 306M386 306L270 326M270 326L150 296M150 296L58 226M245 200L200 62M245 200L436 122M245 200L386 306M245 200L150 296M245 200L128 196M128 196L90 110M128 196L58 226M245 200L340 56"
                stroke="#a9c0f2"
                strokeOpacity=".6"
                strokeWidth="2"
                fill="none"
              />
              <g fill="#dfe8ff">
                <circle cx="90" cy="110" r="13" />
                <circle cx="200" cy="62" r="9" />
                <circle cx="340" cy="56" r="9" />
                <circle cx="436" cy="122" r="13" />
                <circle cx="470" cy="236" r="9" />
                <circle cx="386" cy="306" r="9" />
                <circle cx="270" cy="326" r="9" />
                <circle cx="150" cy="296" r="9" />
                <circle cx="58" cy="226" r="9" />
                <circle cx="128" cy="196" r="9" />
              </g>
            </g>
            <circle
              className="l3-hub"
              cx="245"
              cy="200"
              r="20"
              fill="#8fa9ef"
              opacity=".55"
              filter="url(#l3-soft)"
            />
            <circle cx="245" cy="200" r="12" fill="#eef3ff" />
          </g>
          <g className="l3-stack">
            <g transform="translate(0 0) matrix(0.809 -0.32 0.588 0.441 4 648)">
              <rect
                x="286"
                y="166"
                width="62"
                height="46"
                rx="8"
                fill="#2a3f86"
                stroke="#a9c0f2"
                strokeWidth="1.5"
              />
            </g>
            <g transform="translate(0 -9) matrix(0.809 -0.32 0.588 0.441 4 648)">
              <rect
                x="286"
                y="166"
                width="62"
                height="46"
                rx="8"
                fill="#2a3f86"
                stroke="#a9c0f2"
                strokeWidth="1.5"
              />
            </g>
            <g transform="translate(0 -18) matrix(0.809 -0.32 0.588 0.441 4 648)">
              <rect
                x="286"
                y="166"
                width="62"
                height="46"
                rx="8"
                fill="#2a3f86"
                stroke="#a9c0f2"
                strokeWidth="1.5"
              />
            </g>
          </g>
        </g>
        <g className="l3 l3-paper">
          <g transform="translate(0 12) matrix(0.809 -0.32 0.588 0.441 4 409)">
            <rect width="520" height="374" rx="10" fill="#c9ced6" />
          </g>
          <g transform="matrix(0.809 -0.32 0.588 0.441 4 409)">
            <rect width="520" height="374" rx="10" fill="#fff" stroke="#d9dce1" />
            <path d="M0 10a10 10 0 0 1 10-10h500a10 10 0 0 1 10 10v36.75H0Z" fill="#f0f2f4" />
            <path
              d="M0 46.8H520M0 93.5H520M0 140.3H520M0 187H520M0 233.8H520M0 280.5H520M0 327.3H520M104 0V374M208 0V374M312 0V374M416 0V374"
              stroke="#eef0f3"
              strokeWidth="2"
              fill="none"
            />
            <path d="M0 46.75H520" stroke="#d9dce1" strokeWidth="2" />
            <path
              d="M26 23.4h48M130 23.4h40M234 23.4h52M338 23.4h36M442 23.4h44"
              stroke="#5d6475"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M26 70.2h52M130 70.2h40M338 70.2h40M26 116.9h52M234 116.9h40M442 116.9h40M26 163.7h52M130 163.7h40M338 163.7h40M26 210.4h52M234 210.4h40M338 210.4h40M26 257.2h52M130 257.2h40M442 257.2h40M26 303.9h52M234 303.9h40M26 350.7h52M130 350.7h40M338 350.7h40"
              stroke="#8a90a0"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <rect
              x="312"
              y="46.75"
              width="104"
              height="46.75"
              fill="none"
              stroke="#1f7a45"
              strokeWidth="3"
            />
          </g>
        </g>
        <path
          className="l3-link l3-link-2"
          d="M319.8 333.2V657.8"
          stroke="#8fa9ef"
          strokeWidth="3"
          fill="none"
        />
        <g className="l3 l3-glass">
          <g transform="translate(0 10) matrix(0.809 -0.32 0.588 0.441 4 170)">
            <rect width="520" height="374" rx="20" fill="#fff" fillOpacity=".06" />
          </g>
          <g transform="matrix(0.809 -0.32 0.588 0.441 4 170)">
            <rect
              width="520"
              height="374"
              rx="20"
              fill="#3a3f49"
              fillOpacity=".72"
              stroke="#fff"
              strokeOpacity=".5"
              strokeWidth="2"
            />
            <rect width="520" height="374" rx="20" fill="#fff" fillOpacity=".05" />
            <g fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".38" strokeWidth="1.5">
              <rect x="56" y="118" width="176" height="92" rx="22" />
              <rect x="150" y="244" width="176" height="92" rx="22" />
            </g>
            <rect
              x="284"
              y="66"
              width="176"
              height="92"
              rx="22"
              fill="#34c672"
              fillOpacity=".2"
              stroke="#34c672"
              strokeWidth="2.5"
            />
            <circle cx="372" cy="112" r="7" fill="#fff" />
          </g>
        </g>
        <path
          className="l3-link l3-link-1"
          d="M370.8 100.4L322.8 293.2"
          stroke="#fff"
          strokeOpacity=".85"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0.1 9"
          fill="none"
        />
        <g className="l3-check">
          <circle cx="319.8" cy="315.2" r="20" fill="#34c672" stroke="#fff" strokeWidth="3" />
          <path
            d="M311.8 315.2l6 6 10-11"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      </svg>
      <ol className="lyr-list">
        <li data-l="1">
          <span className="lyr-no">01</span>
          <div>
            <h2 className="lyr-name">
              앱 레이어 <span>Apps</span>
            </h2>
            <p className="lyr-line">필요한 순간, 필요한 도구를 꺼내 씁니다</p>
            <p className="lyr-sub">
              기본 앱과 앱 스토어를 통해 업무에 필요한 도구를 확장할 수 있습니다
            </p>
          </div>
        </li>
        <li data-l="2">
          <span className="lyr-no">02</span>
          <div>
            <h2 className="lyr-name">
              워크스페이스 <span>Workspace</span>
            </h2>
            <p className="lyr-line">익숙한 엑셀 양식 그대로 사용합니다</p>
            <p className="lyr-sub">기존 업무 환경을 유지하면서 작성하고 검토합니다</p>
          </div>
        </li>
        <li data-l="3">
          <span className="lyr-no">03</span>
          <div>
            <h2 className="lyr-name">
              회사 데이터 <span>Ontology</span>
            </h2>
            <p className="lyr-line">
              일할수록 회사의 <b className="hand">업무 지도</b>가 완성됩니다
            </p>
            <p className="lyr-sub">문서와 업무에서 발생한 데이터, 관계, 출처와 이력이 축적됩니다</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
