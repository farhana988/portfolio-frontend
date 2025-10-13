import Link from "next/link";
import { Eye, Github, Send } from "lucide-react";
import { ProjectCardProps } from "@/types/project.interface";

const ProjectCard = ({ project }: ProjectCardProps) => {
  const { thumbnail, name, liveLink, id, features, description, githubLink } =
    project || {};

  return (
    <div className="max-w-full overflow-hidden shadow-md rounded-xl bg-white">
      <section className="flex flex-col md:flex-row gap-5 md:items-center">
        {/* Image section */}
        <div
          className="relative h-52 lg:h-64 rounded-t-xl w-full md:w-10/12 
          md:max-w-[500px] lg:max-w-[337px] xl:max-w-[450px]"
          style={{
            backgroundImage: `url(${thumbnail})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black opacity-40 rounded-t-xl"></div>

          <div className="relative z-10 p-8 w-full h-full">
            <h3 className="font-semibold text-2xl mb-4 text-white absolute top-4 left-3">
              {name}
            </h3>

            <div className="flex justify-end absolute bottom-3 right-3 gap-4">
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border-2 border-white hover:scale-110 transition-transform"
              >
                <Eye className="animate-pulse text-white w-5 h-5" />
              </a>

              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border-2 border-white hover:scale-110 transition-transform"
              >
                <Github className="animate-pulse text-white w-5 h-5" />
              </a>

              <Link
                href={`/project/${id}`}
                className="p-2 rounded-md border-2 border-white hover:scale-110 transition-transform"
              >
                <Send className="animate-pulse text-white w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        {/* features */}
        <div className="mx-5 md:mx-0 md:mr-1">
          <h3 className="text-base xl:text-xl font-semibold mb-2 opacity-85">
            Features:
          </h3>
          <ul className="list-disc pl-5">
            {features.map((feature: string, index: number) => (
              <li
                key={index}
                className="text-xs md:text-sm xl:text-base opacity-70"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* des */}

      <div className="text-sm lg:text-base mx-5 my-3">
        <span className="text-base xl:text-xl font-semibold opacity-85">
          Description:
        </span>
        <p className="opacity-70 text-xs md:text-sm xl:text-base mt-2">
          {description.slice(0, 100)}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
