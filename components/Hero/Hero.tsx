"use client";
import Image from "next/image";
import Button from "../ui/Button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  useGSAP(() => {
    gsap.to(".box", {
      rotation: 360,
      duration: 5,
      ease: "elastic.inOut",
      yoyo: true,
      // repeat: -1,
    });
  }, []);
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5 py-4 flex not-lg:flex-col items-center justify-center lg:justify-between w-full z-10 h-auto lg:h-[80vh] ">
      <div className="w-full md:w-[90%] lg:w-178">
        <h1 className="text-5xl md:text-7xl font-black ">
          Transforming{" "}
          <span className=" bg-linear-to-bl from-tetiary inline-block box to-pink-300 px-3 rounded-xl">
            Ideas
          </span>{" "}
          into Reality
        </h1>
        <p className="md:w-136.75 py-7 md:text-[20px] text-[15px] ">
          Crafting clean, modern digital experiences through web development,
          design, and innovative solutions.
        </p>
        <Button text="Book a Meeting" />

        <div className="py-7 flex items-center gap-3 md:gap-5">
          <Image src={"/Group.png"} height={80} width={80} alt="Hero Image" />
          <p className="md:text-md text-sm">
            Over <span className="font-semibold">50+</span> clients have worked
            with us
          </p>
        </div>
      </div>

      {/* Image  */}
      <div className=" relative flex-1 w-full aspect-2/3 h-auto not-lg:hidden animate-pulse">
        <Image
          src="/robot.png"
          fill
          alt="Hero Image"
          className="object-contain "
          priority
        />
      </div>
    </section>
  );
};

export default Hero;
