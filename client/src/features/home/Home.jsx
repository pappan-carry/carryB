import React from "react";
import Hero from "./components/Hero";
import SectionTwo from "./components/SectionTwo";
import SectionThree from "./components/SectionThree";
import ParallaxSection from "./components/ParallaxSection";
import SectionFive from "./components/SectionFive";
import Products from "./components/Products";

const Home = () => {
  return (
    <div>
      <Hero />
      <SectionTwo />
      <Products />
      <SectionThree />
      <ParallaxSection />
      <SectionFive />
    </div>
  );
};

export default Home;
