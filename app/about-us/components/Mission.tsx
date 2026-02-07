import Image from "next/image";
import React from "react";

const Mission = () => {
  return (
    <div className="flex items-center justify-between w-full my-10">
      <div className="not-md:hidden">
        <Image
          src={"/dart.png"}
          unoptimized
          width={600}
          height={600}
          alt={"Innovation"}
          className=""
        />
      </div>
      <div className="writeup w-148.5">
        <h3 className="text-4xl font-semibold py-5">Our Mission</h3>
        <div className="flex gap-5 flex-col py-2">
          <p>
            Our mission is to help brands and businesses succeed in the digital
            space by building solutions that are both functional and impactful.
            We focus on understanding real business needs, translating them into
            thoughtful design, and delivering technology that performs reliably
            at scale. Through collaboration, innovation, and attention to
            detail, we create digital products that improve user experience,
            strengthen brand presence, and support long-term growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Mission;
