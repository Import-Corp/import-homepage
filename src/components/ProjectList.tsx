"use client";

import { useState } from "react";
import { isOngoing, period, projects, sectors, years, type Sector } from "@/data/projects";

export default function ProjectList() {
  const [sector, setSector] = useState<Sector | null>(null);
  const shown = projects.filter((item) => !sector || item.sector === sector);

  return (
    <>
      <div className="pj-tabs" role="group" aria-label="분야로 고르기">
        {[null, ...sectors].map((item) => (
          <button
            key={item ?? "all"}
            type="button"
            aria-pressed={sector === item}
            onClick={() => setSector(item)}
          >
            {item ?? "전체"}
            <span>{item ? projects.filter((p) => p.sector === item).length : projects.length}</span>
          </button>
        ))}
      </div>
      <div className="pj-years" aria-live="polite">
        {years.map((year) => {
          const rows = shown.filter((item) => item.year === year);
          if (!rows.length) return null;
          return (
            <section key={year} className="pj-year">
              <h2 className="co-year">{year}</h2>
              <ul>
                {rows.map((item) => (
                  <li key={item.title}>
                    <span className="pj-sector">{item.sector}</span>
                    <b>{item.title}</b>
                    {item.via && <span className="pj-via">{item.via}</span>}
                    <span className="pj-when">
                      {period(item)}
                      {isOngoing(item) && <i>진행 중</i>}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
