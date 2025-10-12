import { IBlog } from "@/types/blog.interface";

export const fetchBlogs = async (): Promise<IBlog[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  const data = await res.json();
  return data;
};

export const fetchBlogById = async (id: string): Promise<IBlog> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog/${id}`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog details");
  }

  return res.json();
};

export async function createBlog(data: IBlog & { adminId: number }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to create blog");
  }

  return res.json();
}
