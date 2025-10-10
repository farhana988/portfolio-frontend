import { IProjects } from "@/types/project.interface";

export const fetchProjects = async (): Promise<IProjects[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error("Failed to fetch projects");

  const data = await res.json();
  return data;
};

export const fetchProjectById = async (id: string): Promise<IProjects> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/project/${id}`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch Project details");
  }

  return res.json();
};
