import { ExperienceProps } from "@/data/aboutMeData";

const Experience = ({ experiences }: ExperienceProps) => {
  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold mb-6">Experience</h2>
      <div className="space-y-6">
        {experiences.map(({ role, company, period, details }, idx) => (
          <div key={idx} className="relative pl-6">
            <span
              className="absolute left-0 top-0 h-full w-1 rounded"
              style={{
                background: "linear-gradient(180deg, #ff6f61, #b84438)",
              }}
            ></span>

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
