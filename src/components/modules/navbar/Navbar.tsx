"use client";
import React, { useState } from "react";
import NavLinks from "./NavLinks";
import Link from "next/link";
import LoginButton from "@/components/buttons/LoginButton";
import Hamburger from "./Hamburger";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/30 backdrop-blur-md shadow-md mx-auto max-w-[1600px]">
      <div className="relative px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 relative">
          {/* Logo - Left */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl xl:text-3xl font-bold tracking-wide"
            >
              Portfolio
            </Link>
          </div>

          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
            <NavLinks />
          </div>

          <div className="flex items-center space-x-4 lg:space-x-6">
            <div className="hidden lg:block">
              <LoginButton />
            </div>

            <div className="flex lg:hidden items-center space-x-3">
              <LoginButton />
              <Hamburger isOpen={isMobileMenuOpen} toggle={toggleMobileMenu} />
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 border-t border-slate-300 pt-4">
            <NavLinks isMobile />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
