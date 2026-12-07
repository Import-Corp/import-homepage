"use client";

import { useState } from "react";
import CaseCard from "./CaseCard";
import { cases, kinds } from "@/data/cases";

const PAGE_SIZE = 9;

export default function CaseList() {
  const [kind, setKind] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const matched = cases.filter((item) => !kind || item.kind === kind);
  const shown = matched.slice(0, limit);
  const tabs = [{ label: "모두", value: "" }, ...kinds.map((value) => ({ label: value, value }))];

  return (
    <section className="cases" aria-label="도입 사례">
      <div className="cases-tools">
        <div className="tabs" role="group" aria-label="업종">
          {tabs.map(({ label, value }) => (
            <button
              key={label}
              className={value === kind ? "tab on" : "tab"}
              type="button"
              aria-pressed={value === kind}
              onClick={() => {
                setKind(value);
                setLimit(PAGE_SIZE);
              }}
            >
              {label}{" "}
              <span>
                {value ? cases.filter((item) => item.kind === value).length : cases.length}
              </span>
            </button>
          ))}
        </div>
        <p className="cases-count" aria-live="polite">
          {shown.length < matched.length
            ? `${matched.length}곳 중 ${shown.length}곳`
            : `${matched.length}곳`}
        </p>
      </div>
      <div className="case-grid">
        {shown.map((item) => (
          <CaseCard key={item.name} item={item} />
        ))}
      </div>
      <button
        className="btn btn-line cases-more"
        type="button"
        hidden={shown.length === matched.length}
        onClick={() => setLimit(limit + PAGE_SIZE)}
      >
        더 보기
      </button>
    </section>
  );
}
