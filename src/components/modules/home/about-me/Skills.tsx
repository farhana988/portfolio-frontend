import { SkillsProps } from "@/data/aboutMeData";
import React from "react";

const Skills = ({ skills }: SkillsProps) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <li key={idx} className="border px-4 rounded-full text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
