import { waterDataItems } from "../../constants";
import FeatureCard from "../ui/FeatureCard";
import SectionHeader from "../ui/SectionHeader";

function WaterData() {
  return (
    <section id="water-data" className="bg-white/70 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Water data"
          title="Water levels are context, not a guarantee"
          text="The app combines open hydrology data with manually maintained paddling limits to provide an orientation aid."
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
