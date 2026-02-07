import Image from "next/image";
import React from "react";

const Story = () => {
  return (
    <div className="flex items-center justify-between w-full my-10">
      <div className="writeup w-148.5">
        <h3 className="text-4xl font-semibold py-5">Our Story</h3>
        <div className="flex gap-5 flex-col py-2">
          <p>
            We started with a simple belief: digital products should be
            practical, reliable, and built to grow with businesses—not slow them
            down. What began as a small team focused on solving real problems
            has evolved into a digital agency trusted by startups and growing
            brands. From websites and mobile apps to intuitive UI/UX design, our
            journey has been driven by one thing; results.
          </p>
          <p>
            {" "}
            We don’t build for aesthetics alone; we build for performance,
            usability, and long-term value. Every project is approached with
            strategy, attention to detail, and a clear understanding of business
            goals.{" "}
          </p>
          <p>
            {" "}
            Over the years, we’ve partnered with clients across different
            industries, helping them turn ideas into scalable digital solutions.
            Our process is collaborative, transparent, and rooted in modern
            technology because good software is not magic, it’s discipline.
            Today, we continue to push boundaries, refine our craft, and deliver
            products that work in the real world.
          </p>
        </div>
      </div>
      <div className="not-md:hidden">
        <Image
          src={"/globe.png"}
          unoptimized
          width={600}
          height={600}
          alt={"Innovation"}
          className=""
        />
      </div>
    </div>
  );
};

export default Story;
