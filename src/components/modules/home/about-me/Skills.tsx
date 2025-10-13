import { SkillsProps } from "@/data/aboutMeData";
import React from "react";

const Skills = ({ skills }: SkillsProps) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <li
            key={idx}
            className="px-4 py-0.5 rounded-full text-sm font-semibold text-white/80
            bg-gradient-to-r from-[#e65a4c] to-[#8b3327]
            "
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
