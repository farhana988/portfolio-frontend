import ProjectForm from "@/components/forms/ProjectForm";
import Heading from "@/components/shared/Heading";
import { fetchProjectById } from "@/lib/api/project";
import React from "react";

const EditProject = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const project = await fetchProjectById(id);
  return (
    <div className="max-w-5xl mx-auto ">
      <Heading ti1="Ed" ti2="it proje" ti3="ct" />
      <ProjectForm project={project} />
    </div>
  );
};

export default EditProject;
