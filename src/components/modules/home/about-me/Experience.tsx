import { ExperienceProps } from "@/data/aboutMeData";
import React from "react";

const Experience = ({ experiences }: ExperienceProps) => {
  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold mb-6">Experience</h2>
      <div className="space-y-6">
        {experiences.map(({ role, company, period, details }, idx) => (
          <div key={idx} className="border-l-4 pl-4">
            <h3 className="font-medium">{role}</h3>
            <p className="text-xs text-gray-600 italic">
              {company} | {period}
            </p>
            <p className="mt-2 text-sm">{details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
