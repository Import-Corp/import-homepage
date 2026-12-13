import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost && `https://${vercelHost}`);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: siteUrl ? { NEXT_PUBLIC_SITE_URL: siteUrl } : {},
  redirects: async () => [{ source: "/si", destination: "/development", permanent: true }],
};

export default function config(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD && !siteUrl) {
    throw new Error("NEXT_PUBLIC_SITE_URL에 실제 사이트 주소를 넣고 빌드하세요.");
  }
  return nextConfig;
}
