"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/site";

export default function CopyAddress() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      className="btn btn-line"
      type="button"
      onClick={() => navigator.clipboard.writeText(company.address).then(() => setCopied(true))}
    >
      <svg
        width={18}
        height={18}
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="6.5" y="6.5" width="8" height="8" rx="1.5" />
        <path d="M11.5 4V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1H5" />
      </svg>
      <span>{copied ? "복사했습니다" : "주소 복사"}</span>
    </button>
  );
}
