import Heading from "@/components/shared/Heading";
import Image from "next/image";
import React from "react";
const paragraphs = [
  `I'm a web developer with a passion for turning ideas into interactive, user-friendly experiences using React, JavaScript, and Tailwind CSS.`,
  `With skills in both front-end and back-end (Node.js), I enjoy building full-stack applications that are clean, efficient, and intuitive.`,
  `Beyond coding, I love baking—because like development, it’s all about mixing creativity with precision.`,
];
const AboutMePage = () => {
  return (
    <>
      <Heading ti1={"Ab"} ti2={"out"} ti3={" Me"}></Heading>
      <div className="rounded-2xl md:text-lg opacity-75 bg-cover bg-center relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div
                  className="absolute inset-0 bg-black
                   rounded-2xl rotate-6"
                ></div>

                <Image
                  src="/images/about.jpg"
                  alt=""
                  className="w-80 h-80 absolute inset-0  rounded-2xl "
                  width={200}
                  height={200}
                />
              </div>
            </div>
          </div>
          <section className="space-y-3">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className={`text-sm md:text-base xl:text-lg
                leading-relaxed
               ${index === paragraphs.length - 1 ? "" : ""}`}
              >
                {text}
              </p>
            ))}
          </section>
        </div>
      </div>
    </>
  );
};

export default AboutMePage;
