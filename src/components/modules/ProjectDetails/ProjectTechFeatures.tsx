import { ProjectCardProps } from "@/types/project.interface";

const ProjectTechFeatures = ({ project }: ProjectCardProps) => {
  const { technologies, features } = project || {};
  return (
    <>
      {/* technologies */}
      <div>
        <h3 className="text-lg xl:text-2xl font-semibold mb-2 opacity-85">
          Technologies:
        </h3>
        <ul className="list-disc pl-5">
          {technologies.map((tech: string, index: number) => (
            <li key={index} className="text-sm xl:text-lg opacity-70">
              {tech}
            </li>
          ))}
        </ul>
      </div>
      {/* features */}
      <div>
        <h3 className="text-lg xl:text-2xl font-semibold mb-2 opacity-85">
          Features:
        </h3>
        <ul className="list-disc pl-5">
          {features.map((feature: string, index: number) => (
            <li key={index} className="text-sm xl:text-lg opacity-70">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ProjectTechFeatures;
