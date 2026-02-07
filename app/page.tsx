"use client";
import Build from "@/components/build";
import Choose from "@/components/choose";
import Faq from "@/components/faq";
import Hero from "@/components/Hero";
import Services from "@/components/services";
import Started from "@/components/started/Started";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <section className="">
      <Hero />
      <Stats />
      <Services />
      <Choose />
      <Started />
      <Faq />
      <Build />
    </section>
  );
};

export default Home;
