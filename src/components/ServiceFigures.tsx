"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export default function ServiceFigures() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // 처음부터 보이는 자리(서비스 화면)에서는 완성된 그림 그대로 둔다
    if (box.getBoundingClientRect().top + scrollY < innerHeight) return;
    const figures = [...box.querySelectorAll<HTMLElement>(".fig")];
    let frame = 0;
    const draw = () => {
      frame = 0;
      for (const figure of figures) {
        const { top, height } = figure.querySelector("svg")!.getBoundingClientRect();
        const progress = (innerHeight * 0.85 - top - height * 0.3) / (innerHeight * 0.45);
        figure.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(3));
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={root} className="figs" aria-label="해 드리는 일">
      <figure className="fig rv" style={{ "--d": "0ms" } as CSSProperties}>
        <svg viewBox="0 40 360 250" aria-hidden="true">
          <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 206.0)">
            <rect
              x="0"
              y="14"
              width="96"
              height="64"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 206.0)">
            <rect
              x="140"
              y="0"
              width="62"
              height="62"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 206.0)">
            <rect
              x="36"
              y="128"
              width="132"
              height="50"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 206.0)">
            <rect
              x="206"
              y="112"
              width="74"
              height="92"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g className="ly" style={{ "--i": 0, "--n": 4 } as CSSProperties}>
            <path
              d="M92.7 136.2V210.2"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 137.0)">
              <rect
                x="0"
                y="14"
                width="96"
                height="64"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 132.0)">
              <rect
                x="0"
                y="14"
                width="96"
                height="64"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".62", stroke: "#cfe7da" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 1, "--n": 4 } as CSSProperties}>
            <path
              d="M170.6 140.7V170.7"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 181.0)">
              <rect
                x="140"
                y="0"
                width="62"
                height="62"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 176.0)">
              <rect
                x="140"
                y="0"
                width="62"
                height="62"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 2, "--n": 4 } as CSSProperties}>
            <path
              d="M184.3 136.0V236.0"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 111.0)">
              <rect
                x="36"
                y="128"
                width="132"
                height="50"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 106.0)">
              <rect
                x="36"
                y="128"
                width="132"
                height="50"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".62", stroke: "#cfe7da" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 3, "--n": 4 } as CSSProperties}>
            <path
              d="M285.0 147.0V199.0"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 159.0)">
              <rect
                x="206"
                y="112"
                width="74"
                height="92"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6957 -0.2752 0.5057 0.3793 36 154.0)">
              <rect
                x="206"
                y="112"
                width="74"
                height="92"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
        </svg>
        <figcaption>
          <h3>골라 옵니다</h3>
          <p>수많은 새 기술 가운데 고객의 일에 정말 쓸모 있는 것만 골라 옵니다</p>
        </figcaption>
      </figure>
      <figure className="fig rv" style={{ "--d": "110ms" } as CSSProperties}>
        <svg viewBox="0 40 360 250" aria-hidden="true">
          <g className="ly" style={{ "--i": 0, "--n": 5 } as CSSProperties}>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 222.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 216.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 1, "--n": 5 } as CSSProperties}>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 198.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 192.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 2, "--n": 5 } as CSSProperties}>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 174.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 168.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 3, "--n": 5 } as CSSProperties}>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 150.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 144.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".2", stroke: "#6fb894" }}
              />
            </g>
          </g>
          <g className="ly" style={{ "--i": 4, "--n": 5 } as CSSProperties}>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 126.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".42"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <g transform="matrix(0.6472 -0.2560 0.4704 0.3528 98.6 120.0)">
              <rect
                x="0"
                y="0"
                width="170"
                height="112"
                rx="5"
                stroke="currentColor"
                strokeOpacity=".95"
                strokeWidth="1.2"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ fill: "#12804a", fillOpacity: ".62", stroke: "#cfe7da" }}
              />
            </g>
          </g>
        </svg>
        <figcaption>
          <h3>맞춥니다</h3>
          <p>고객이 일하던 순서와 쓰던 파일에 맞게 다듬습니다</p>
        </figcaption>
      </figure>
      <figure className="fig rv" style={{ "--d": "220ms" } as CSSProperties}>
        <svg viewBox="0 40 360 250" aria-hidden="true">
          <g transform="matrix(0.8090 -0.3200 0.5880 0.4410 42.0 194.0)">
            <rect
              width="220"
              height="168"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".42"
              strokeWidth="1"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g transform="matrix(0.8090 -0.3200 0.5880 0.4410 42.0 186.0)">
            <rect
              width="220"
              height="168"
              rx="5"
              stroke="currentColor"
              strokeOpacity=".95"
              strokeWidth="1.2"
              fill="none"
              vectorEffect="non-scaling-stroke"
              style={{ fill: "#eef0f3", fillOpacity: ".08" }}
            />
            <path
              d="M0 28H220M0 56H220M0 84H220M0 112H220M0 140H220M44 0V168M88 0V168M132 0V168M176 0V168"
              stroke="currentColor"
              strokeOpacity=".42"
              strokeWidth="1"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M8 14H30M52 14H76M96 14H118M8 42H26M8 70H32M8 98H24M8 126H30M140 42H164M184 70H208M52 126H74M140 154H166M184 14H206M96 154H116"
              stroke="currentColor"
              strokeOpacity=".5"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="88"
              y="84"
              width="44"
              height="28"
              fill="#34c672"
              fillOpacity=".22"
              stroke="#34c672"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g className="ly ly-line" style={{ "--i": 0, "--n": 1 } as CSSProperties}>
            <path
              d="M188.6 136.0V194.0"
              stroke="currentColor"
              strokeOpacity=".55"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g className="ly ly-rise" style={{ "--i": 0, "--n": 1 } as CSSProperties}>
            <g className="hover">
              <g transform="matrix(0.8090 -0.3200 0.5880 0.4410 42.0 126.0)">
                <rect
                  x="88"
                  y="84"
                  width="44"
                  height="28"
                  rx="5"
                  stroke="currentColor"
                  strokeOpacity=".42"
                  strokeWidth="1"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
              <g transform="matrix(0.8090 -0.3200 0.5880 0.4410 42.0 122.0)">
                <rect
                  x="88"
                  y="84"
                  width="44"
                  height="28"
                  rx="5"
                  stroke="currentColor"
                  strokeOpacity=".95"
                  strokeWidth="1.2"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  style={{ fill: "#12804a", fillOpacity: ".62", stroke: "#cfe7da" }}
                />
              </g>
            </g>
          </g>
        </svg>
        <figcaption>
          <h3>쉬워집니다</h3>
          <p>늘 쓰던 문서를 그대로 쓰는데, 하던 일이 더 쉬워집니다</p>
        </figcaption>
      </figure>
    </section>
  );
}
