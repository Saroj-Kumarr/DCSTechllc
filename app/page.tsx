import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import React from "react";

const page = () => {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <About />
    </div>
  );
};

export default page;
