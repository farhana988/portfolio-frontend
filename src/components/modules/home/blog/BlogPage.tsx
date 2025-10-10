import BlogCard from "@/components/cards/BlogCard";
import Heading from "@/components/shared/Heading";
import { fetchBlogs } from "@/lib/api/blog";
import { IBlog } from "@/types/blog.interface";
import React from "react";

const BlogPage = async () => {
  const blogs = await fetchBlogs();
  return (
    <>
      <Heading ti1="My" ti2=" Blog" ti3="s" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {blogs?.map((blog: IBlog) => (
          <BlogCard key={blog.id} blog={blog} showReadMore />
        ))}
      </div>
    </>
  );
};

export default BlogPage;
