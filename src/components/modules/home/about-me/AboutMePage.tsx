import Heading from "@/components/shared/Heading";
import { experiences, paragraphs, skills } from "@/data/aboutMeData";
import Image from "next/image";
import React from "react";
import Skills from "./Skills";
import Experience from "./Experience";
import SocialLinks from "@/components/shared/SocialLinks";

const AboutMePage = () => {
  return (
    <>
      <Heading ti1={"Ab"} ti2={"out"} ti3={" Me"}></Heading>
      <div className="rounded-2xl md:text-lg opacity-75 bg-cover bg-center relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-black rounded-2xl rotate-6"></div>

                <Image
                  src="/images/about.jpg"
                  alt="About me image"
                  className="w-80 h-80 absolute inset-0 rounded-2xl"
                  width={320}
                  height={320}
                />
              </div>
              <div className="flex justify-center mt-10">
                <SocialLinks />
              </div>
            </div>
          </div>
          <section className="space-y-3">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="text-sm md:text-base xl:text-lg leading-relaxed"
              >
                {text}
              </p>
            ))}
            <Skills skills={skills} />
          </section>
        </div>

        {/* Experience Section */}
        <Experience experiences={experiences} />

        {/* Skills Section */}
      </div>
    </>
  );
};

export default AboutMePage;
