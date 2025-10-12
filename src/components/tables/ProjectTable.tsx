"use client";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Project_TABLE_HEADERS } from "@/data/tableData";
import { useProject } from "@/hooks/useProject";
import { IProjects } from "@/types/project.interface";
import ProjectTableRow from "../modules/dashboard/project/ProjectTableRow";

const ProjectTable = () => {
  const { projects, removeProjectById } = useProject();

  return (
    <div className="w-full lg:max-w-[730px] xl:max-w-[1110px] 2xl:max-w-[1270px] overflow-x-scroll">
      <Table className="table-auto">
        <TableHeader>
          <TableRow>
            {Project_TABLE_HEADERS.map((header) => (
              <TableHead key={header}>{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project: IProjects) => (
            <ProjectTableRow
              key={project.id}
              project={project}
              onDelete={removeProjectById}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProjectTable;
