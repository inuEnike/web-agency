import Image from "next/image";
import React from "react";

interface ICard {
  src: string;
  title: string;
  text: string;
}

const Card = ({ src, title, text }: ICard) => {
  return (
    <div className="bg-no md:w-86.5 w-full h-full py-7 rounded-3xl flex flex-col justify-center items-center card px-6 cursor-pointer hover:scale-105 ease-in-out transition-transform duration-500">
      <div className="text-center">
        <div className="flex items-center justify-center">
          <Image
            src={src}
            alt="web development icon"
            width={200}
            height={200}
            className="object-contain"
          />
        </div>
        <div className="">
          <h3 className="text-xl font-semibold py-5">{title}</h3>
          <p className="text-sm leading-6">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
