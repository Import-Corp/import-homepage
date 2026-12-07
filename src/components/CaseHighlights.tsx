import CaseCard from "./CaseCard";
import { cases } from "@/data/cases";

export default function CaseHighlights() {
  return (
    <div className="case-grid up">
      {cases.slice(0, 3).map((item) => (
        <CaseCard key={item.name} item={item} />
      ))}
    </div>
  );
}
