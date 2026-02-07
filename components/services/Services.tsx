import Image from "next/image";
import React from "react";

const Services = () => {
  return (
    <section className="flex flex-col justify-center md:my-28 mt-10">
      <h2 className="not-md:px-5.5 z-50 font-semibold text-[26px] not-md:py-7 xl:text-[36px] m-auto md:w-144.5 text-center">
        Our Ultimate Set of Services for Your Ideas Implementation
      </h2>
      <div className="">
        <div className="frame absolute -left-7 -z-10 bottom-8">
          <Image
            src={"/Frame-small.png"}
            alt="frame small"
            width={170}
            height={170}
          />
        </div>
        <div className="xl:px-31.5 lg:px-21.5 px-5.5 z-50 relative">
          <div className=" h-auto my-10 py-10 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 lg:gap-7 xl:grid-cols-4 place-items-center ">
            <div className="w-[95%] px-3 md:w-85.25 h-full bg-no rounded-lg py-7 flex justify-center flex-col text-center items-center">
              <div className="">
                <Image
                  src={"/analysis.png"}
                  alt="analysis"
                  width={170}
                  height={170}
                  className="object-contain"
                />
              </div>
              <h2 className="text-[24px] pt-3 font-bold">Web Development</h2>
              <p className="pt-3 text-[16px] w-full md:w-66.25">
                Modern, fast, and responsive websites built with clean code and
                best practices.
              </p>
            </div>

            <div className="w-[95%] px-3 md:w-85.25 h-full bg-no rounded-lg py-7 flex justify-center flex-col text-center items-center">
              <div className="">
                <Image
                  src={"/consult.png"}
                  alt="analysis"
                  width={170}
                  height={170}
                  className="object-contain"
                />
              </div>
              <h2 className="text-[24px] pt-3 font-bold">
                UI & Frontend Engineering
              </h2>
              <p className="pt-3 text-[16px] w-full md:w-66.25">
                Pixel-perfect interfaces built with React, Next.js, and modern
                frontend tools.
              </p>
            </div>

            <div className="w-[95%] px-3 md:w-85.25 h-full bg-no rounded-lg py-7 flex justify-center flex-col text-center items-center">
              <div className="">
                <Image
                  src={"/data.png"}
                  alt="analysis"
                  width={170}
                  height={170}
                  className="object-contain"
                />
              </div>
              <h2 className="text-[24px] pt-3 font-bold">
                Backend & API Development
              </h2>
              <p className="pt-3 text-[16px] w-full md:w-66.25">
                Scalable APIs, databases, and server-side logic to power your
                applications.
              </p>
            </div>
            <div className="w-[95%] px-3 md:w-85.25 h-full bg-no rounded-lg py-7 flex justify-center flex-col text-center items-center">
              <div className="">
                <Image
                  src={"/analysis.png"}
                  alt="analysis"
                  width={170}
                  height={170}
                  className="object-contain"
                />
              </div>
              <h2 className="text-[24px] pt-3 font-bold">
                Performance Optimization
              </h2>
              <p className="pt-3 text-[16px] w-full md:w-66.25">
                Speed, SEO, and accessibility improvements to make your site
                faster and rank better.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
