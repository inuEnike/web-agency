import Image from "next/image";
import React from "react";

const Greetings = () => {
  return (
    <div>
      <div className="bg-no rounded-2xl h-9ss4 px-7 not-md:py-5 not-lg:py-3 ">
        <div className="services rounded-2xl">
          <div className="left rounded-2xl flex justify-between items-center">
            <div className="w-161.25">
              <h2 className="text-3xl md:text-4xl font-semibold">
                Our Comprehensive{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-bl from-tetiary to-pink-500 font-bold ">
                  Digital Solutions
                </span>{" "}
              </h2>
              <p className="py-7 not-md:text-sm">
                At Imperium Agency, we offer a comprehensive suite of digital
                solutions designed to propel your business to new heights in the
                digital realm. With a team of skilled professionals,
                cutting-edge technologies, and a passion for innovation, we are
                committed to delivering exceptional results for every project we
                undertake. From captivating web design that leaves a lasting
                impression to seamless web development that ensures optimal
                functionality, we cover every aspect of your online presence.
              </p>
            </div>
            <div className="not-md:hidden">
              <Image
                src={"/settings.png"}
                unoptimized
                width={500}
                height={500}
                alt={"Innovation"}
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Greetings;
