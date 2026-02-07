import Image from "next/image";
import React from "react";

const Choose = () => {
  return (
    <section className="relative mt-10 md:my-28 xl:px-31.5 lg:px-21.5 px-5.5">
      <h2 className="font-semibold text-[26px] xl:text-[36px] text-center md:mb-22">
        Why Choose Us
      </h2>

      {/* Container */}
      <div className="relative h-auto md:h-[40vh] lg:max-w-275 mx-auto not-lg:grid place-items-center ">
        {/* 1 */}
        <div className="circle md:absolute left-0 top-20 w-70 h-70 md:h-80 md:w-80 lg:w-90 lg:h-90 px-4 bg-no rounded-full border-background border-8 flex flex-col items-center justify-center text-center">
          <Image src="/quality.png" alt="icon" width={50} height={50} />
          <h3 className="text-[20px] font-semibold py-3">Innovation</h3>
          <p className="text-sm text-gray-400">
            Pushing boundaries in AI, blockchain, and quantitative trading.
          </p>
        </div>

        {/* 2 */}
        <div className="circle md:absolute md:left-1/4 top-0 w-70 h-70 md:h-80 md:w-80 lg:w-90 lg:h-90 px-4 bg-no rounded-full border-background border-8 flex flex-col items-center justify-center text-center">
          <Image src="/quality.png" alt="icon" width={50} height={50} />
          <h3 className="text-[20px] font-semibold py-3">Collaboration</h3>
          <p className="text-sm text-gray-400">
            Working closely with clients to build tailored solutions.
          </p>
        </div>

        {/* 3 */}
        <div className="circle md:absolute md:left-2/4 top-20 w-70 h-70 md:h-80 md:w-80 lg:w-90 lg:h-90 px-4 bg-no rounded-full border-background border-8 flex flex-col items-center justify-center text-center">
          <Image src="/quality.png" alt="icon" width={50} height={50} />
          <h3 className="text-[20px] font-semibold py-3">Excellence</h3>
          <p className="text-sm text-gray-400">
            High standards in performance, quality, and delivery.
          </p>
        </div>

        {/* 4 */}
        <div className="circle md:absolute md:left-3/4 top-0 w-70 h-70 md:h-80 md:w-80 lg:w-90 lg:h-90 px-4 bg-no rounded-full border-background border-8 flex flex-col items-center justify-center text-center">
          <Image src="/quality.png" alt="icon" width={50} height={50} />
          <h3 className="text-[20px] font-semibold py-3">Integrity</h3>
          <p className="text-sm text-gray-400">
            Transparency and ethics at the core of everything.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Choose;
