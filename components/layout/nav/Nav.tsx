"use client";
import Logo from "../Logo";
import { Routes } from "@/constant/routes";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { usePathname } from "next/navigation";
import { RiCloseLargeLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import MobileNav from "./MobileNav";
import { useState } from "react";

const Nav = () => {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);

  function handleToggleNav() {
    setNavOpen((prev) => !prev);
  }

  return (
    <nav className="sticky top-0 bg-background z-50 ">
      <div className="flex items-center justify-between w-full h-24 xl:px-31.5 lg:px-21.5 px-5.5 py-4">
        <Logo />
        <ul className="flex items-center lg:gap-6.5 gap-4.5 not-lg:hidden">
          {Routes.map((link, i) => (
            <li key={i} className="cursor-pointer">
              <Link
                href={link.href}
                className={` ${pathname == link.href ? "text-white font-bold text-md" : "text-foreground text-md text-[16px]"} cursor-pointer`}
              >
                {link.label}
                {pathname == link.href && (
                  <div className="w-auto bg-linear-to-bl from-tetiary to-pink-500 h-0.5 px-5"></div>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="not-lg:hidden block">
          <Button text="Contact Us" />
        </div>

        <button className="lg:hidden block" onClick={handleToggleNav}>
          {navOpen ? (
            <RiCloseLargeLine className="text-2xl font-bold" />
          ) : (
            <RxHamburgerMenu className="text-2xl font-bold" />
          )}
        </button>
      </div>
      {navOpen && <MobileNav closeNav={() => setNavOpen(false)} />}
    </nav>
  );
};

export default Nav;
