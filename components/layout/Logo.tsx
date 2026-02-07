import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href={"/"}>
      <div className="relative ">
        <Image
          alt="Imperium Logo"
          src="/imp-light.png"
          height={130}
          width={130}
          className="object-contain w-[80%]"
        />
      </div>
    </Link>
  );
};

export default Logo;
