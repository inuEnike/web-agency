import Image from "next/image";
import React from "react";
import { FiArrowRight } from "react-icons/fi";

const Build = () => {
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5 w-full">
      <div className="bg-no w-full m-auto md:p-10 not-md:px-3 not-md:py-3 flex lg:flex-row rounded-md flex-col justify-between items-center ">
        <div className="lg:w-153.5 w-full">
          <h2 className="text-4xl md:text-6xl font-semibold not-md:font-medium tracking-wider">
            Let’s Build Something{" "}
            <span className="bg-linear-to-bl from-tetiary to-pink-500 bg-clip-text text-transparent">
              {" "}
              Amazing
            </span>
          </h2>
          <p className="py-4 text-[13px] md:text-[16px]">
            Pizza ipsum dolor meat lovers buffalo. Extra broccoli parmesan
            ricotta garlic dolor sauce marinara Chicago marinara. Tomato dolor
            pesto pesto Bianca pesto roll onions.
          </p>
          <form className="flex items-center justify-between bg-transparent border-tetiary/20 border-2 md:w-[70%] my-7 rounded-md">
            <input
              type="text"
              placeholder="Enter your email"
              className="focus:outline-none px-3 h-14 w-full"
            />
            <button className="bg-linear-to-bl from-tetiary to-pink-500 text-foreground w-35 h-10.5 text-sm font-semibold rounded-lg hover:scale-110 ease-in-out transition-transform duration-500 cursor-pointer shadow-tetiary shadow-sm flex items-center justify-center">
              <FiArrowRight size={20} />
            </button>
          </form>
        </div>
        <div className="not-md:hidden">
          <Image
            src={"/Innovate.gif"}
            unoptimized
            width={600}
            height={600}
            alt={"Innovation"}
            className=""
          />
        </div>
      </div>
    </section>
  );
};

export default Build;
