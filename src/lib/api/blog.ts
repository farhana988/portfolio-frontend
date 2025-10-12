import { IBlog } from "@/types/blog.interface";
// get all blogs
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
// get single blog
export const fetchBlogById = async (id: string): Promise<IBlog> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog/${id}`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog details");
  }

  return res.json();
};
// create a blog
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

// delete

export async function deleteBlog(id: number | string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to delete blog");
  }

  return res.json();
}

// update

export const updateBlog = async (id: number | string, data: Partial<IBlog>) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to update blog");
  }

  return res.json();
};
