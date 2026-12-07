import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = { poweredByHeader: false };

export default function config(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error("NEXT_PUBLIC_SITE_URL에 실제 사이트 주소를 넣고 빌드하세요.");
  }
  return nextConfig;
}
