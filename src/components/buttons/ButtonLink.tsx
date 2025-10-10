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
        className={`border-2 font-medium px-4 py-2 rounded-md transition-all duration-200 shadow-sm hover:shadow-md ${className}`}
      >
        {children}
      </button>
    </Link>
  );
};

export default ButtonLink;
