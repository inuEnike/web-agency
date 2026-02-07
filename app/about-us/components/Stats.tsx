import { stats } from "@/constant/stats";
import React from "react";

const Stats = () => {
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5  my-7 grid md:grid-col-2 grid-cols-1 gap-2 lg:grid-cols-3 xl:grid-cols-5 w-full place-items-center">
      {stats.map((stat, id) => (
        <div
          className="bg-no rounded-xl w-full lg:w-81 h-31.25 flex justify-center text-center items-center flex-col"
          key={id}
        >
          <h3 className="uppercase">
            {stat.label1} {stat.label2}
          </h3>
          <p className="text-4xl font-bold text-foreground/70 py-2">
            {stat.value}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Stats;
