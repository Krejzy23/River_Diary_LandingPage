import { features } from "../../constants";
import FeatureCard from "../ui/FeatureCard";
import SectionHeader from "../ui/SectionHeader";

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-20">
      <SectionHeader
        eyebrow="App features"
        title="Built for real river trips"
        text="River Diary focuses on practical trip records rather than social feeds or public profiles."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard {...feature} key={feature.title} />
        ))}
      </div>
    </section>
  );
}

export default Features;
