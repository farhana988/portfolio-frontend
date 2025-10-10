import { IBlog } from "@/types/blog.interface";

export const fetchBlogs = async (): Promise<IBlog[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  const data = await res.json();
  return data;
};

export const fetchBlogById = async (id: string): Promise<IBlog> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog details");
  }

  return res.json();
};
