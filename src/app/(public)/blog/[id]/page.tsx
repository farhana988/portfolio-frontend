import React from "react";
import Heading from "@/components/shared/Heading";
import BlogCard from "@/components/cards/BlogCard";
import { fetchBlogById } from "@/lib/api/blog";
import { IBlog } from "@/types/blog.interface";

export const generateStaticParams = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`);
  const data = await res.json();
  return data.slice(0, 2).map((blog: IBlog) => ({
    id: String(blog.id),
  }));
};

const BlogDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await fetchBlogById(id);

  return (
    <>
      <Heading ti1="Bl" ti2="og deta" ti3="ils" />
      <BlogCard key={blog.id} blog={blog} />
    </>
  );
};

export default BlogDetails;
