import Link from "next/link";
import type { CaseItem } from "@/data/cases";

export default function CaseCard({ item }: { item: CaseItem }) {
  return (
    <Link className="case-card" href="/cases/example">
      <span className="case-logo" aria-hidden="true">
        로고
      </span>
      <span className="case-body">
        <b className="case-name">{item.name}</b>
        <span className="case-what">{item.summary}</span>
        <span className="case-meta">
          <span>{item.document}</span>
          <span>{item.product}</span>
        </span>
      </span>
    </Link>
  );
}
