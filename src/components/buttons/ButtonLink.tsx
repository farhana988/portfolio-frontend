import Link from "next/link";
import React from "react";
interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}
const ButtonLink = ({ href, children, className = "" }: ButtonLinkProps) => {
  return (
    <Link href={href}>
      <button
        className={`py-1.5 px-8 rounded rounded-tr-2xl rounded-bl-2xl font-semibold shadow-lg
          bg-gradient-to-r from-[#ff6f61] to-[#b84438] hover:from-[#e65a4c] hover:to-[#8b3327]
           ${className}`}
      >
        {children}
      </button>
    </Link>
  );
};

export default ButtonLink;
