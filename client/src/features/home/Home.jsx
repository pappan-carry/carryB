import React from "react";
import Hero from "./components/Hero";
import SectionTwo from "./components/SectionTwo";
import SectionThree from "./components/SectionThree";
import ParallaxSection from "./components/ParallaxSection";
import SectionFive from "./components/SectionFive";

const Home = () => {
  return (
    <div>
      <Hero />
      <SectionTwo />
      <SectionThree />
      <ParallaxSection />
      <SectionFive />
    </div>
  );
};

export default Home;
