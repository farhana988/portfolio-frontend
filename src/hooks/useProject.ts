import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { useEffect, useState } from "react";
import { IProjects, ProjectFormInput } from "@/types/project.interface";
import { createProject, fetchProjects, updateProject } from "@/lib/api/project";

interface UseProjectProps {
  initialProject?: IProjects;
  onSuccess?: (project: IProjects) => void;
}

export const useProject = ({
  initialProject,
  onSuccess,
}: UseProjectProps = {}) => {
  const router = useRouter();
  const [projects, setProjects] = useState<IProjects[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<ProjectFormInput>({
    defaultValues: {
      name: initialProject?.name || "",
      thumbnail: initialProject?.thumbnail || "",
      description: initialProject?.description || "",
      liveLink: initialProject?.liveLink || "",
      githubLink: initialProject?.githubLink || "",
      technologies: initialProject?.technologies?.join(", ") || "",
      features: initialProject?.features?.join("\n") || "",
      challenges: initialProject?.challenges?.join("\n") || "",
      createdAt: initialProject?.createdAt || "",
      updatedAt: initialProject?.updatedAt || "",
    },
  });

  useEffect(() => {
    const getProjects = async () => {
      const data = await fetchProjects();
      setProjects(data);
    };

    getProjects();
  }, []);

  const removeProjectById = (id: number) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  useEffect(() => {
    if (initialProject) {
      setValue("name", initialProject.name);
      setValue("description", initialProject.description);
    }
  }, [initialProject, setValue]);

  const onSubmit = async (data: ProjectFormInput) => {
    const formattedProject: IProjects = {
      ...data,
      technologies: data.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean),
      features: data.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      challenges: data.challenges
        .split("\n")
        .map((c) => c.trim())
        .filter(Boolean),
    };

    try {
      let result: IProjects;

      if (initialProject?.id) {
        result = await updateProject(initialProject.id, formattedProject);
        showSuccessToast("Project updated successfully!");
        console.log(result);
      } else {
        result = await createProject(formattedProject);
        showSuccessToast("Project created successfully!");
        reset();
      }

      if (onSuccess) {
        onSuccess(result);
      } else {
        router.push("/dashboard/my-projects");
      }
    } catch {
      showErrorToast(
        `Error ${initialProject?.id ? "updating" : "creating"} Project`
      );
    }
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    projects,
    removeProjectById,
    reset,
  };
};
