import Image from "next/image";
import React from "react";

const Achievment = () => {
  return (
    <section className="md:sh-[60vh] py-20 flex justify-center flex-col h-auto not-md:my-10 ">
      <div className="w-full">
        <div className="flex items-center justify-between w-full lg:flex-row flex-col">
          <h2 className="text-4xl md:text-5xl text-center font-semibold">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-bl from-tetiary to-pink-500 font-bold ">
              Achievements
            </span>
          </h2>
          <p className="md:w-156.5 py-5 pb-5 not-lg:text-center">
            Over the years, we’ve delivered high-quality digital solutions to
            clients across different industries. Our work reflects a commitment
            to excellence, innovation, and results that drive real business
            growth.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center">
        <div className="my-10 not-md:items-center not-md:justify-center flex flex-col gap-7">
          <div className="flex items-center gap-5">
            <h2 className="text-9xl font-bold text-transparent bg-linear-to-t bg-clip-text to-tetiary ">
              20
            </h2>
            <Image
              src={"/group-right.png"}
              alt="group circle right icon"
              width={80}
              height={60}
              className="object-contain"
            />
          </div>

          <div className="flex items-center gap-5">
            <Image
              src={"/group-left.png"}
              alt="group circle left icon"
              width={60}
              height={60}
              className="object-contain"
            />
            <h2 className="text-9xl font-bold text-transparent bg-linear-to-t bg-clip-text to-tetiary ">
              25
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-10">
          <div className="flex items-center gap-7 w-full">
            <div className="md:w-34 w-full h-18 bg-tetiary">
              <div className="bg-no w-full h-full rounded-lg flex justify-center items-center">
                <h2 className="text-3xl font-bold">1</h2>
              </div>
            </div>
            <div className="">
              <h2 className="text-3xl">Best Digital Agency</h2>
              <p className="py-3">
                We’ve earned this recognition by consistently delivering
                high-quality digital solutions that help brands grow. Through
                thoughtful design, clean code, and reliable execution, we turn
                ideas into products that create real impact.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-7 w-full">
            <div className="">
              <h2 className="text-3xl">Proven Digital Excellence</h2>
              <p className="py-3">
                We’ve consistently delivered high-quality digital solutions by
                combining strategy, design, and development. Every project
                reflects our commitment to performance, usability, and long-term
                value.
              </p>
            </div>
            <div className="md:w-34 w-full h-18 bg-tetiary">
              <div className="bg-no w-full h-full rounded-lg flex justify-center items-center">
                <h2 className="text-3xl font-bold">2</h2>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-7 w-full">
            <div className="md:w-34 w-full h-18 bg-tetiary">
              <div className="bg-no w-full h-full rounded-lg flex justify-center items-center">
                <h2 className="text-3xl font-bold">3</h2>
              </div>
            </div>
            <div className="">
              <h2 className="text-3xl">Trusted by Growing Brands</h2>
              <p className="py-3">
                Businesses rely on us to transform ideas into reliable digital
                products. Our work helps brands strengthen their online presence
                and connect effectively with their audience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievment;
