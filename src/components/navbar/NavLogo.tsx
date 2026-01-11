import Link from "next/link";
import React from "react";
import Image from "next/image";
import img from "./../../../public/tm_logo.png"

export const NavLogo = () => {
  return (
    <Link href="/">
      <Image  src={img} alt="logo" width={100} height={100} />
    </Link>
  );
};
