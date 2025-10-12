import ProjectForm from "@/components/forms/ProjectForm";
import React from "react";

const AddProject = () => {
  return (
    <div className="max-w-5xl mx-auto py-4">
      <h2 className="text-2xl font-semibold mb-6">Add Project</h2>
      <ProjectForm />
    </div>
  );
};

export default AddProject;
