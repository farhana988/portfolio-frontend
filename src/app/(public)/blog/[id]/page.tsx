import React from "react";
import Heading from "@/components/shared/Heading";
import BlogCard from "@/components/cards/BlogCard";
import { fetchBlogById } from "@/lib/api/blog";
import { BlogDetailsProps } from "@/types/blog.interface";

const BlogDetails = async ({ params }: BlogDetailsProps) => {
  const blog = await fetchBlogById(params.id);

  return (
    <>
      <Heading ti1="Bl" ti2="og deta" ti3="ils" />
      <BlogCard key={blog.id} blog={blog} />
    </>
  );
};

export default BlogDetails;
