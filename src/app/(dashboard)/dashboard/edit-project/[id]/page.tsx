import ProjectForm from "@/components/forms/ProjectForm";
import { fetchProjectById } from "@/lib/api/project";
import React from "react";

const EditProject = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const project = await fetchProjectById(id);
  return (
    <div className="max-w-5xl mx-auto py-4">
      <h2 className="text-2xl font-semibold mb-6">Edit project</h2>
      <ProjectForm project={project} />
    </div>
  );
};

export default EditProject;
