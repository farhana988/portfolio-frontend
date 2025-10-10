import { ProjectCardProps } from "@/types/project.interface";
import React from "react";
import ProjectImage from "../modules/ProjectDetails/ProjectImage";
import ProjectLinksBtn from "../modules/ProjectDetails/ProjectLinksBtn";
import ProjectTechFeatures from "../modules/ProjectDetails/ProjectTechFeatures";
import ProjectChallengesFuture from "../modules/ProjectDetails/ProjectChallengesFuture";

const ProjectDetailsCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="p-6 lg:p-10 shadow-md rounded-2xl ">
      <section className="flex flex-col lg:flex-row gap-6 xl:gap-10 lg:items-center">
        <div className="relative lg:w-2/3">
          {/* image */}
          <ProjectImage project={project} />
          {/* btns */}
          <ProjectLinksBtn project={project} />
        </div>
        {/* Technologies & Features  */}
        <div className="flex gap-7 lg:gap-2 lg:flex-col lg:w-1/3">
          <ProjectTechFeatures project={project} />
        </div>
      </section>
      {/* Description, Challenges & Future */}
      <ProjectChallengesFuture project={project} />
    </div>
  );
};

export default ProjectDetailsCard;
