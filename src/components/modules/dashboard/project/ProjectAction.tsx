"use client";
import { deleteProject } from "@/lib/api/project";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { ProjectCardProps } from "@/types/project.interface";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProjectActionProps extends ProjectCardProps {
  onDelete: (id: number) => void;
}

const ProjectAction = ({ project, onDelete }: ProjectActionProps) => {
  const router = useRouter();
  const handleDelete = async (id: number) => {
    try {
      await deleteProject(id);
      onDelete(id);
      showSuccessToast(
        "project deleted",
        "The project was deleted successfully."
      );
    } catch (error) {
      console.error("Failed to delete project:", error);
      showErrorToast(
        "Deletion failed",
        "There was an error deleting the project."
      );
    }
  };

  const handleEdit = () => {
    router.push(`/dashboard/edit-project/${project.id}`);
  };

  return (
    <>
      <button
        type="button"
        className=" text-blue-600 hover:bg-blue-100 transition"
        onClick={handleEdit}
      >
        <Edit size={16} />
      </button>
      <button
        type="button"
        className="  text-red-600 hover:bg-red-100 transition"
        onClick={() => handleDelete(project.id)}
      >
        <Trash2 size={16} />
      </button>
    </>
  );
};

export default ProjectAction;
