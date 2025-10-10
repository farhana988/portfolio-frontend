import SocialLinks from "@/components/shared/SocialLinks";
import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className=" grid grid-cols-12 gap-8 px-5 md:px-10 lg:px-20 mt-52">
        {/* Left: Developer Info */}
        <div className="col-span-12 md:col-span-8 space-y-4">
          <div className="space-y-2">
            <span className="block text-xl lg:text-3xl font-bold opacity-90">
              Fatema Farhana
            </span>
            <span className="block font-semibold xl:text-xl opacity-75">
              Web Developer
            </span>
            <span
              className="block w-full md:w-80 lg:w-[400px] xl:w-[600px] opacity-65 
            xl:text-lg"
            >
              I am a web developer skilled in React, Tailwind CSS, JavaScript,
              and Node.js, passionate about creating seamless, user-centered
              digital experiences. Outside of coding, I love experimenting with
              baking, where creativity and precision come together.
            </span>
          </div>
        </div>

        {/* Right: Social Links */}
        <div className="col-span-12 md:col-span-4">
          <h6 className="text-xl lg:text-3xl font-bold opacity-90 mb-4">
            Connect with me
          </h6>
          <div className="grid grid-flow-col gap-4">
            <SocialLinks />
          </div>
        </div>
      </footer>

      {/* Divider */}
      <div className="flex w-11/12 mx-auto flex-col">
        <div className="divider"></div>
      </div>

      {/* Footer Bottom */}
      <div className="justify-center flex py-4">
        <p className="xl:text-xl">
          Copyright © {new Date().getFullYear()} - All rights reserved by
          Farhana
        </p>
      </div>
    </div>
  );
};

export default Footer;
