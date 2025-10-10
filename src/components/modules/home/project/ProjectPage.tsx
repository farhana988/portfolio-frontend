import ProjectCard from "@/components/cards/ProjectCard";
import Heading from "@/components/shared/Heading";
import { IProjects } from "@/types/project.interface";
import React from "react";

const ProjectPage = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project`, {
    cache: "no-store",
  });
  const data = await res.json();
  console.log(data);
  return (
    <>
      <Heading ti1="My " ti2="Projec" ti3="ts" />

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data?.map((project: IProjects) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
};

export default ProjectPage;
