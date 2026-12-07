export default function LayerStage() {
  return (
    <div className="stage-pic" aria-hidden="true">
      <svg className="pic" viewBox="0 0 572 661">
        <defs>
          <radialGradient id="pool-s">
            <stop offset="0" stopColor="#1b1f26" />
            <stop offset="1" stopColor="#0f1115" />
          </radialGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <ellipse cx="286" cy="330" rx="286" ry="320" fill="url(#pool-s)" />
        <g className="lay">
          <g transform="translate(0 349) matrix(0.809 -0.320 0.588 0.441 2 142)">
            <rect width="440" height="360" rx="16" fill="#151f45" />
          </g>
          <g transform="translate(0 340) matrix(0.809 -0.320 0.588 0.441 2 142)">
            <rect
              width="440"
              height="360"
              rx="16"
              fill="none"
              stroke="#4f7cff"
              strokeWidth="6"
              opacity=".7"
              filter="url(#glow)"
            />
            <rect
              width="440"
              height="360"
              rx="16"
              fill="#1f2e63"
              stroke="#a9c0f2"
              strokeWidth="1.5"
            />
            <path
              stroke="#a9c0f2"
              strokeOpacity=".3"
              strokeWidth="8"
              strokeLinecap="round"
              d="M52 60H194M234 60H316M52 108H154M234 108H356M52 156H214M234 156H296M52 204H164M234 204H336M52 252H184M234 252H306"
            />
            <rect
              x="32"
              y="296"
              width="376"
              height="44"
              fill="none"
              stroke="#a9c0f2"
              strokeWidth="2"
            />
            <path
              stroke="#a9c0f2"
              strokeWidth="8"
              strokeLinecap="round"
              d="M52 318H174M234 318H346"
            />
          </g>
        </g>
        <g transform="translate(0 179) matrix(0.809 -0.320 0.588 0.441 2 142)">
          <rect width="440" height="360" rx="8" fill="#c9ced6" />
        </g>
        <g transform="translate(0 170) matrix(0.809 -0.320 0.588 0.441 2 142)">
          <rect width="440" height="360" rx="8" fill="#fff" stroke="#d9dce1" />
          <path
            stroke="#eef0f3"
            strokeWidth="2"
            d="M0 40H440M0 80H440M0 120H440M0 160H440M0 200H440M0 240H440M0 280H440M0 320H440M88 0V360M176 0V360M264 0V360M352 0V360"
          />
          <path
            stroke="#334155"
            strokeWidth="8"
            strokeLinecap="round"
            d="M16 20H64M104 20H144M192 20H244M280 20H316M368 20H412M16 60H68M16 100H52M16 140H72M16 180H60M16 220H66M16 260H56M16 300H70M120 60H160M128 100H160M208 60H248M304 100H336M388 140H424M296 180H336M120 260H160M208 260H248M128 300H160M216 300H248M120 220H160M208 220H248"
          />
          <rect
            className="fade in"
            x="88"
            y="200"
            width="176"
            height="120"
            fill="none"
            stroke="#3b5aa0"
            strokeWidth="3"
          />
        </g>
        <path className="fade" d="M261.5 425V595" stroke="#8fa9ef" strokeWidth="3" />
        <g className="lay in">
          <g transform="translate(0 9) matrix(0.809 -0.320 0.588 0.441 2 142)">
            <rect width="440" height="360" rx="16" fill="#fff" fillOpacity=".07" />
          </g>
          <g transform="matrix(0.809 -0.320 0.588 0.441 2 142)">
            <rect
              width="440"
              height="360"
              rx="16"
              fill="#fff"
              fillOpacity=".13"
              stroke="#fff"
              strokeOpacity=".55"
              strokeWidth="2"
            />
            <g fill="#fff" fillOpacity=".2" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5">
              <rect x="40" y="44" width="96" height="96" rx="20" />
              <rect x="172" y="44" width="96" height="96" rx="20" />
              <rect x="304" y="44" width="96" height="96" rx="20" />
            </g>
          </g>
        </g>
      </svg>
      <ul className="layers">
        <li className="on">앱</li>
        <li className="on now">워크스페이스</li>
        <li>회사 데이터</li>
      </ul>
    </div>
  );
}
