import Button from "@/components/ui/Button";
import { Routes } from "@/constant/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

interface MobileNavProps {
  closeNav: () => void;
}

const MobileNav = ({ closeNav }: MobileNavProps) => {
  const pathname = usePathname();
  return (
    <>
      <ul className="flex flex-col items-center gap-5.5 lg:hidden z-50 my-5 bg-background">
        {Routes.map((link, i) => (
          <li key={i} className="cursor-pointer">
            <Link
              href={link.href}
              onClick={closeNav}
              className={` ${pathname == link.href ? "text-foreground font-bold text-md" : "text-foreground/85 text-sm text-[16px]"} cursor-pointer`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <div className="md:hidden block">
          <Button text="Get In Touch" />
        </div>
      </ul>
    </>
  );
};

export default MobileNav;
