import { TableCell, TableRow } from "@/components/ui/table";
import { IProjects } from "@/types/project.interface";
import ProjectAction from "./ProjectAction";

const ProjectTableRow = ({
  project,
  onDelete,
}: {
  project: IProjects;
  onDelete: (id: number) => void;
}) => {
  return (
    <TableRow key={project.id}>
      <TableCell>{project.name}</TableCell>
      <TableCell>{project.thumbnail.slice(0, 50)}...</TableCell>
      <TableCell>{project.liveLink.slice(0, 50)}...</TableCell>
      <TableCell>{project.githubLink.slice(0, 50)}...</TableCell>
      <TableCell>{project.technologies.slice(0, 50)}...</TableCell>
      <TableCell>{project.features.slice(0, 50)}...</TableCell>
      <TableCell>{project.description.slice(0, 50)}...</TableCell>
      <TableCell>{project.challenges.slice(0, 50)}...</TableCell>
      <TableCell>{new Date(project.createdAt).toLocaleDateString()}</TableCell>
      <TableCell className="flex gap-4">
        <ProjectAction project={project} onDelete={onDelete} />
      </TableCell>
    </TableRow>
  );
};

export default ProjectTableRow;
