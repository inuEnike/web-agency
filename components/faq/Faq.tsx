import React from "react";
import FaqCard from "./FaqCard";
import { faqData } from "@/constant/FaqData";
import Image from "next/image";

const Faq = () => {
  return (
    <section className="py-10 relative xl:px-31.5 lg:px-21.5 px-5.5 ">
      <div className="frame absolute right-7 -z-10 bottom-8">
        <Image
          src={"/Frame-small.png"}
          alt="frame small"
          width={170}
          height={170}
        />
      </div>
      <div>
        <h2 className="not-md:px-5.5 z-50 font-semibold text-[26px] not-md:py-3 xl:text-[36px] m-auto md:w-144.5 text-center">
          Frequently Asked Question
        </h2>
      </div>
      <div className="flex justify-center flex-col items-center my-10 ">
        {faqData.map((data) => (
          <FaqCard
            key={data.id}
            message={data.answer}
            title={data.question}
            number={data.id.toString().padStart(2, "0")}
          />
        ))}
      </div>
      <div className="frame absolute -left-7 -z-10 top-10">
        <Image
          src={"/Frame-small.png"}
          alt="frame small"
          width={170}
          height={170}
        />
      </div>
    </section>
  );
};

export default Faq;
