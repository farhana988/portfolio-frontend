import ProjectTable from "@/components/tables/ProjectTable";
import React from "react";

const MyProjects = () => {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold mb-4">My Created Projects</h1>
      <ProjectTable />
    </div>
  );
};

export default MyProjects;
