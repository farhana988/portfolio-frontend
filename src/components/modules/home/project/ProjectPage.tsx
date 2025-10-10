import ProjectCard from "@/components/cards/ProjectCard";
import Heading from "@/components/shared/Heading";
import { fetchProjects } from "@/lib/api/project";
import { IProjects } from "@/types/project.interface";
import React from "react";

const ProjectPage = async () => {
  const projects = await fetchProjects();
  return (
    <>
      <Heading ti1="My " ti2="Projec" ti3="ts" />

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects?.map((project: IProjects) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
};

export default ProjectPage;
