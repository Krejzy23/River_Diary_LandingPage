import { legalHighlights } from "../../constants";
import FeatureCard from "../ui/FeatureCard";

function LegalHighlights() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {legalHighlights.map((highlight) => (
        <FeatureCard {...highlight} key={highlight.title} />
      ))}
    </div>
  );
}

export default LegalHighlights;
