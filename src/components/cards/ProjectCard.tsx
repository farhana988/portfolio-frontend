import Link from "next/link";
import { Eye, Send } from "lucide-react";
import { ProjectCardProps } from "@/types/project.interface";

const ProjectCard = ({ project }: ProjectCardProps) => {
  const { thumbnail, name, liveLink, id } = project || {};
  return (
    <div
      className="max-w-full overflow-hidden shadow-md rounded-xl relative"
      style={{
        backgroundImage: `url(${thumbnail})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay on image */}
      <div className="absolute inset-0 bg-black opacity-40 rounded-xl"></div>

      <div className="relative z-10 p-8 w-full h-52 lg:h-64">
        <h3 className="font-semibold text-2xl mb-4 text-white absolute top-4 left-3">
          {name}
        </h3>

        <div className="flex justify-between absolute bottom-3 right-3 gap-4">
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md border-2 border-white hover:scale-110 transition-transform"
          >
            <Eye className="animate-pulse text-white w-5 h-5" />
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
  );
};

export default ProjectCard;
