import Link from "next/link";
import React from "react";

const NavbarLogo = () => {
  return (
    <div className="flex-shrink-0">
      <Link
        href="/"
        className="text-2xl xl:text-3xl font-bold tracking-wide 
              bg-gradient-to-r from-[#ff6f61] to-[#b84438] 
              bg-clip-text text-transparent
               hover:from-[#e65a4c] hover:to-[#8b3327]"
      >
        Portfolio
      </Link>
    </div>
  );
};

export default NavbarLogo;
