import React from "react";
import { Menu, X } from "lucide-react";
interface HamburgerProps {
  isOpen: boolean;
  toggle: () => void;
}

const Hamburger = ({ isOpen, toggle }: HamburgerProps) => {
  return (
    <button
      className="lg:hidden focus:outline-none"
      onClick={toggle}
      aria-label="Toggle menu"
    >
      {isOpen ? (
        <X className="w-6 h-6 text-black" />
      ) : (
        <Menu className="w-6 h-6 text-black" />
      )}
    </button>
  );
};

export default Hamburger;
