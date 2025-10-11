import ProjectDetailsCard from "@/components/cards/ProjectDetailsCard";
import { fetchProjectById } from "@/lib/api/project";

const ProjectDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const project = await fetchProjectById(id);

  return (
    <div className="mt-10 md:mt-16 xl:mt-20">
      <h2 className="text-3xl xl:text-5xl font-bold mb-4 ml-3 ">
        {project.name}
      </h2>
      <ProjectDetailsCard project={project} />
    </div>
  );
};

export default ProjectDetails;
