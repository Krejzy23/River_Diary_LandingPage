import { waterDataItems } from "../../constants";
import FeatureCard from "../ui/FeatureCard";
import SectionHeader from "../ui/SectionHeader";

function WaterData() {
  return (
    <section id="water-data" className="bg-white/70 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          eyebrow="#Vodní data"
          title="Vodočty dávají kontext, ne konečné rozhodnutí."
          text="Aplikace kombinuje otevřená aktuální hydrologická data s ručně udržovanými vodáckými limity pro orientační podporu rozhodování a sjízdnosti vybraných úseků řek."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {waterDataItems.map((item) => (
            <FeatureCard {...item} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WaterData;
