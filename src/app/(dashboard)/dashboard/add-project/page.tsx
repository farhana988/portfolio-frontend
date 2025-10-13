import ProjectForm from "@/components/forms/ProjectForm";
import Heading from "@/components/shared/Heading";
import React from "react";

const AddProject = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <Heading ti1="Ad" ti2="d Proje" ti3="ct" />
      <ProjectForm />
    </div>
  );
};

export default AddProject;
