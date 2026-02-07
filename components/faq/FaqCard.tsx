"use client";
import React, { useState } from "react";
import { RiCloseLargeLine } from "react-icons/ri";
import { AiOutlinePlus } from "react-icons/ai";

const FaqCard = ({ title, number, message }: IFaqData) => {
  const [showData, setShowData] = useState(false);
  const ToggleAccordion = () => {
    setShowData((prev) => !prev);
  };
  return (
    <div className="w-full">
      <div
        className="bg-no lg:w-[70%] w-full m-auto py-7 rounded-xl cursor-pointer my-3"
        onClick={ToggleAccordion}
      >
        <div className="flex items-center justify-between px-3 mx-5 gap-2 ">
          <div className="bg-linear-to-b from-[#2e2e2e9e] to-[#2e2e2e00] w-16 h-16 md:w-20 md:h-20 not-sm:px-2 rounded-lg  text-center flex justify-center items-center ">
            <h3
              className={`${showData ? "text-tetiary" : "text-foreground"} text-2xl font-bold`}
            >
              {number}
            </h3>
          </div>
          <div className="">
            <p
              className={`text-md md:text-xl ${showData ? "text-tetiary" : "text-foreground"} font-semibold`}
            >
              {title}
            </p>
          </div>
          <button>
            {showData ? (
              <RiCloseLargeLine className="text-2xl font-bold text-tetiary" />
            ) : (
              <AiOutlinePlus className="text-2xl font-bold text-tetiary" />
            )}
          </button>
        </div>

        {showData && (
          <div className="not-md:mx-5.5 pt-3 md:w-[70%] m-auto mb-2">
            <p>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FaqCard;
