import Button from "@/components/ui/Button";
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
                Contact{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-bl from-tetiary to-pink-500 font-bold ">
                  Us
                </span>
              </h2>
              <p className="py-7 not-md:text-sm">
                Get in touch with our team to discuss how we can help transform
                your business. We’re here to help.
              </p>
              <Button text="Get in Touch Now" />
            </div>
            <div className="not-md:hidden">
              <Image
                src={"/message.png"}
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
