"use client";
import React, { useState } from "react";
import NavLinks from "./NavLinks";
import Hamburger from "./Hamburger";
import ButtonLink from "@/components/buttons/ButtonLink";
import NavbarLogo from "./NavbarLogo";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md mx-auto max-w-[1600px]">
      <div className="relative px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 relative">
          {/* Logo - Left */}
          <NavbarLogo />

          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
            <NavLinks />
          </div>

          <div className="flex items-center space-x-4 lg:space-x-6">
            <div className="hidden lg:block">
              <ButtonLink href="/auth/login">Login</ButtonLink>
            </div>

            <div className="flex lg:hidden items-center space-x-3">
              <ButtonLink href="/auth/login">Login</ButtonLink>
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
