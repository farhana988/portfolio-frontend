import { ProjectCardProps } from "@/types/project.interface";
import { Eye, Github } from "lucide-react";

const ProjectLinksBtn = ({ project }: ProjectCardProps) => {
  const { liveLink, githubLink } = project || {};
  return (
    <>
      <div className="flex justify-between absolute bottom-3 right-3 gap-4">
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
      </div>
    </>
  );
};

export default ProjectLinksBtn;
