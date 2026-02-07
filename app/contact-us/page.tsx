import React from "react";
import Greetings from "./components/Greetings";
import Button from "@/components/ui/Button";
import Image from "next/image";

const Contact = () => {
  return (
    <section className="xl:px-31.5 lg:px-21.5 px-5.5 my-5 md:my-10">
      <Greetings />
      <section className="grid grid-cols-2 gap-5 not-lg:grid-cols-1 items-center justify-between my-20 w-full">
        <div className="bg-no lg:w-180.5 w-full py-7 rounded-md flex flex-col justify-center md:px-7 px-3">
          <h3 className="text-2xl font-semibold">Lets talk about your ideas</h3>
          <form action="">
            <div className="flex items-center md:flex-row flex-col w-full gap-5 my-7">
              <input
                type="text"
                placeholder="Enter your first name"
                className="bg-foreground/10 focus:outline-none w-full py-3 h-11.5 px-2 rounded-md"
              />
              <input
                type="text"
                placeholder="Enter your last name"
                className="bg-foreground/10 focus:outline-none w-full py-3 h-11.5 px-2 rounded-md"
              />
            </div>
            <div className="w-full my-7">
              <input
                type="text"
                placeholder="Email Address"
                className="bg-foreground/10 focus:outline-none w-full py-3 h-11.5 px-2 rounded-md"
              />
            </div>
            <div className="w-full my-7">
              <input
                type="text"
                placeholder="Phone Number"
                className="bg-foreground/10 focus:outline-none w-full py-3 h-11.5 px-2 rounded-md"
              />
            </div>
            <div className="w-full my-7">
              <textarea
                name=""
                cols={30}
                rows={20}
                placeholder="Message...."
                className="bg-foreground/10 focus:outline-none w-full py-3 px-2 rounded-md"
                id=""
              ></textarea>
            </div>
            <Button text="Send a message" />
          </form>
        </div>
        <div className="grid gap-5 h-full">
          <div className="bg-no w-full lg:w-180.5 h-full p-5 grid gap-5 rounded-md">
            <h3 className="text-2xl font-semibold">Contact Information</h3>
            <div className="my-3">
              <div className="flex gap-3 items-center text-[18px]">
                <Image
                  src={"/email.png"}
                  alt="email icon"
                  width={20}
                  height={25}
                  className="object-contain"
                />
                <div className="flex flex-col">
                  <p className="text-md">Email</p>
                  <p className="text-sm text-foreground/60">
                    imperium.dev01@gmail.com
                  </p>
                </div>
              </div>
            </div>
            <div className="my-3">
              <div className="flex gap-3 items-center text-[18px]">
                <Image
                  src={"/phone.png"}
                  alt="phone icon"
                  width={20}
                  height={25}
                  className="object-contain"
                />
                <div className="flex flex-col">
                  <p className="text-md">Phone Number</p>
                  <p className="text-sm text-foreground/60">+234-9012113050</p>
                </div>
              </div>
            </div>
            <div className="my-3">
              <div className="flex gap-3 items-center text-[18px]">
                <Image
                  src={"/location.png"}
                  alt="location icon"
                  width={20}
                  height={25}
                  className="object-contain"
                />
                <div className="flex flex-col">
                  <p className="text-md">Address</p>
                  <p className="text-sm text-foreground/60 capitalize">
                    Km 4, Abuja okene express road, Iyamho uzairue, edo state,
                    nigeria.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-no lg:w-180.5 h-79.75 p-5 grid rounded-md">
            <h3 className="text-2xl font-semibold">Contact Information</h3>
            <p>
              Want to discuss your project in detail? Schedule a free 30-minute
              consultation with our team of experts. We'll help you understand
              how our solutions can benefit your business.
            </p>
            <Button text="Book a Meeting"/>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Contact;
