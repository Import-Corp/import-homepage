"use client";

import { useEffect, useRef } from "react";

// 첫 화면 뒤의 그림. 표의 칸 사이로 빛이 왼쪽에서 오른쪽으로 들어온다(밖의 기술이 일 안으로)
const CELL = 36;
const COLORS = ["52, 198, 114", "86, 132, 214"];

type Run = {
  row: number;
  x: number;
  speed: number;
  length: number;
  color: string;
};

export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let runs: Run[] = [];
    let frame = 0;
    let last = 0;
    let seen = true;

    const spawn = (anywhere: boolean): Run => ({
      row: Math.floor(Math.random() * Math.ceil(height / CELL)),
      x: anywhere ? Math.random() * width : -CELL * 8,
      speed: 40 + Math.random() * 90,
      length: 4 + Math.floor(Math.random() * 7),
      color: COLORS[Math.random() < 0.72 ? 0 : 1],
    });

    const size = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      runs = Array.from({ length: Math.round((width * height) / 52000) + 6 }, () => spawn(true));
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0.5; x < width; x += CELL) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0.5; y < height; y += CELL) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
      runs.forEach((run, index) => {
        run.x += run.speed * dt;
        if (run.x - run.length * CELL > width) runs[index] = spawn(false);
        const head = Math.floor(run.x / CELL);
        for (let i = 0; i < run.length; i++) {
          const alpha = (1 - i / run.length) * (i === 0 ? 0.55 : 0.2);
          ctx.fillStyle = `rgba(${run.color}, ${alpha})`;
          ctx.fillRect((head - i) * CELL + 1, run.row * CELL + 1, CELL - 1, CELL - 1);
        }
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt);
      if (seen) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (still || !seen || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      start();
    });
    watch.observe(canvas);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} className="cp-field" aria-hidden="true" />;
}
