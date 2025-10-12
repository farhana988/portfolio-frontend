import { IProjects } from "@/types/project.interface";
// get all projects
export const fetchProjects = async (): Promise<IProjects[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error("Failed to fetch projects");

  const data = await res.json();
  return data;
};
// get single project
export const fetchProjectById = async (id: string): Promise<IProjects> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project/${id}`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch Project details");
  }

  return res.json();
};

// create a project
export async function createProject(data: IProjects) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to create project");
  }

  return res.json();
}

// delete
export async function deleteProject(id: number | string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to delete Project");
  }

  return res.json();
}

// update
export const updateProject = async (
  id: number | string,
  data: Partial<IProjects>
) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to update project");
  }

  return res.json();
};
