"use client";
import { testimonials } from "@/constant/testimonials";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
const Started = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => prev === testimonials.length - 1 ? 0 : prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  const testimonial = testimonials[current];
  return (
    <section className="my-10 xl:px-31.5 lg:px-21.5 px-5.5">
      <div>
        <h2 className="not-md:px-5.5 z-50 font-semibold text-[26px] not-md:py-3 xl:text-[36px] m-auto md:w-144.5 text-center">
          Why We Started
        </h2>
      </div>

      <section className="flex items-center justify-center gap-5 w-full my-10">
        <div className="cursor-pointer lg:w-full" onClick={prevSlide}>
          <AiOutlineLeft className="text-3xl font-bold" />
        </div>

        <div className="w-full lg:w-[80%] xl:w-[70%] flex justify-center flex-col text-center h-full">
          <div className="flex items-center justify-center gap-2 my-4">
            <hr className="w-full bg-white/30" />
            <Image src="/quote.png" alt="quote" width={40} height={40} />
            <hr className="w-full bg-white/30" />
          </div>

          <p className="text-sm md:text-[16px]">{testimonial.message}</p>
          <p className="text-md py-3 text-tetiary font-bold">
            {testimonial.name}
          </p>
          <small className="text-tetiary">{testimonial.role}</small>
        </div>

        <div
          className="cursor-pointer lg:w-full flex justify-end"
          onClick={nextSlide}
        >
          <AiOutlineRight className="text-3xl font-bold" />
        </div>
      </section>
    </section>
  );
};

export default Started;
