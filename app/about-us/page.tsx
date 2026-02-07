"use client";
import Choose from "@/components/choose";
import Greetings from "./components/Greetings";
import Stats from "./components/Stats";
import Build from "@/components/build";
import Image from "next/image";
import Story from "./components/Story";
import Mission from "./components/Mission";
import Faq from "@/components/faq";

const About = () => {
  return (
    <section className="">
      <Greetings />
      <Stats />
      <section className="sandt my-14 xl:px-31.5 lg:px-21.5 px-5.5 py-7">
        <Story />
        <Mission />
      </section>
        <Faq />
      <Build />
    </section>
  );
};

export default About;
