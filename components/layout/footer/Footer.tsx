"use client";
import Logo from "../Logo";
import { Routes } from "@/constant/routes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  return (
    <footer className="border-t-2 border-foreground/20 mt-20">
      <section className="w-full py-10 flex flex-col justify-center items-center relative xl:px-31.5 lg:px-21.5 px-5.5 ">
        <div className="md:hidden">
          <Logo />
        </div>
        <div className="flex items-center text-center sm:flex-row flex-col gap-7 justify-between py-7 w-full">
          <ul className="flex flex-wrap items-center text-center not-md:justify-center lg:gap-6.5 gap-2 md:gap-4.5">
            {Routes.map((link, i) => (
              <li key={i} className="cursor-pointer text-center">
                <Link
                  href={link.href}
                  className={` ${pathname == link.href ? "text-white font-bold text-md" : "text-foreground text-md text-[16px]"} cursor-pointer`}
                >
                  {link.label}
                  {pathname == link.href && (
                    <div className="w-autso bg-linear-to-bl from-tetiary to-pink-500 h-0.5 px-5"></div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 gap-3 border py-2 px-3 border-foreground/20 rounded-md">
            <div className="w-13.5 xl:w-15.5 lg:h-13.5 xl:h-15.5 rounded-md bg-linear-to-b from-[#242424] to-[#24242407] flex justify-center items-center ">
              <Image
                src={"/facebook.png"}
                alt="facebook icon"
                width={25}
                height={25}
                className="object-contain"
              />
            </div>
            <div className="w-13.5 xl:w-15.5 lg:h-13.5 xl:h-15.5 rounded-md bg-linear-to-b from-[#242424] to-[#24242407] flex justify-center items-center ">
              <Image
                src={"/linkedin.png"}
                alt="linkedin icon"
                width={25}
                height={25}
                className="object-contain"
              />
            </div>
            <div className="w-13.5 xl:w-15.5 lg:h-13.5 xl:h-15.5 rounded-md bg-linear-to-b from-[#242424] to-[#24242407] flex justify-center items-center ">
              <Image
                src={"/x.png"}
                alt="X icon"
                width={25}
                height={25}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 text-centesr lg:grid-cols-4 place-items-center gap-5 items-center justify-center py-7 w-full">
          <div className="flex gap-3 items-center text-[18px]">
            <Image
              src={"/email.png"}
              alt="email icon"
              width={25}
              height={25}
              className="object-contain"
            />
            <p>imperium.dev01@gmail.com</p>
          </div>
          <div className="flex gap-3 items-center text-[18px]">
            <Image
              src={"/phone.png"}
              alt="phone icon"
              width={25}
              height={25}
              className="object-contain"
            />
            <p>+234-9012113050</p>
          </div>
          <div className="flex gap-3 items-center text-[18px]">
            <Image
              src={"/address.png"}
              alt="address icon"
              width={25}
              height={25}
              className="object-contain"
            />
            <p className="text-center">5511 Parkcrest Dr, Suite 103, Austin, TX 78731</p>
          </div>
          <div className="flex gap-3 items-center text-[18px] text-center bg-full justify-end">
            <p className="text-foreground/60">Privacy Policy</p>
            <p className="text-foreground/60">Terms of Service</p>
          </div>
        </div>

        <div className="py-5">
          <h5 className="text-center text-foreground/60">
            © 2025 Imperium Agency. All rights reserved.
          </h5>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
