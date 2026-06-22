import Compliance from "../components/sections/Compliance";
import Faq from "../components/sections/Faq";
import Features from "../components/sections/Features";
import Hero from "../components/sections/Hero";
import WaterData from "../components/sections/WaterData";

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <WaterData />
      <Compliance />
      <Faq />
    </>
  );
}

export default HomePage;
