import Image from "next/image";
import React from "react";
import Greetings from "./components/Greetings";
import Cards from "./components/cards";
import Build from "@/components/build";
import Achievment from "./components/Achievment";

const Services = () => {
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5 my-5 md:my-10">
      <Greetings />
      <main className="my-10">
        <div className="flex flex-col items-center justify-center text-center py-10">
          <h2 className="text-4xl font-semibold">Our Services</h2>
          <p className="py-5 md:w-166.75 ">
            Comprehensive AI, blockchain, and analytics solutions powered by
            deep expertise in machine learning and data engineering
          </p>
        </div>
        <Cards />
        <Achievment />
      </main>
    </section>
  );
};

export default Services;
