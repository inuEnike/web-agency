import React from "react";
import Card from "../Card";
import Image from "next/image";
import { LuBrainCircuit } from "react-icons/lu";

const Cards = () => {
  return (
    <section className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 xl:grid-cols-4 gap-5 items-center justify-between place-items-center">
      <Card
        src="/app.png"
        title="Web Development"
        text="We create websites that work as hard as you do. From simple
            informative pages to complex web platforms, our goal is to help your
            business stand out online. Expect modern design, seamless
            performance, and a web presence that drives results."
      />
      <div className="bg-tetiary rounded-3xl w-full md:w-86.5 h-full cursor-pointer">
        <div className="bg-no w-full h-full py-7 rounded-br-full hover:rounded-br-3xl duration-500 ease-in transition-all rounded-3xl flex flex-col justify-cesnter items-cesnter card px-6">
          <div className="">
            <div className="bg-tetiary rounded-full h-15.5 w-15.5 flex items-center justify-center">
              <LuBrainCircuit className="text-4xl" />
            </div>
            <div className="">
              <h3 className="text-xl font-semibold py-5">Our Strategy</h3>
              <ul className="flex flex-col gap-3 px-3">
                <li className="list-disc">User Research</li>
                <li className="list-disc">Wireframing</li>
                <li className="list-disc">Prototyping</li>
                <li className="list-disc">Design System</li>
                <li className="list-disc">Coding</li>
                <li className="list-disc">Launching</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Card
        src="/web.png"
        title="App Development"
        text="We build mobile and web applications designed to solve real problems. From sleek, user-friendly interfaces to powerful backends, our apps deliver performance, reliability, and an experience your users will love. Turn your idea into a seamless digital solution."
      />
      <Card
        src="/ui.png"
        title="UI/UX Design"
        text="We craft intuitive and visually appealing designs that put your users first. Our UI/UX solutions focus on seamless navigation, engaging interactions, and memorable experiences to keep users coming back. Design that not only looks good but works effortlessly."
      />
    </section>
  );
};

export default Cards;
