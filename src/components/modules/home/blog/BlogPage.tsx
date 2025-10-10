import BlogCard from "@/components/cards/BlogCard";
import Heading from "@/components/shared/Heading";
import { IBlog } from "@/types/blog.interface";
import React from "react";

const BlogPage = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`, {
    cache: "no-store",
  });
  const data = await res.json();
  console.log(data);
  return (
    <>
      <Heading ti1="My" ti2=" Blog" ti3="s" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data?.map((blog: IBlog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </>
  );
};

export default BlogPage;
