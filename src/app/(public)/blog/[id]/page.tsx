import React from "react";
import Heading from "@/components/shared/Heading";
import BlogCard from "@/components/cards/BlogCard";
import { fetchBlogById, fetchBlogs } from "@/lib/api/blog";
import { IBlog } from "@/types/blog.interface";

export const generateStaticParams = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/blog`);
  const data = await res.json();
  return data.slice(0, 5).map((blog: IBlog) => ({
    id: String(blog.id),
  }));
};

const BlogDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await fetchBlogById(id);
  const allBlogs = await fetchBlogs();

  return (
    <>
      <Heading ti1="Bl" ti2="og deta" ti3="ils" />
      <div className="flex gap-5 flex-col md:flex-row">
        <div className="w-full md:w-8/12 xl:w-9/12">
          <BlogCard key={blog.id} blog={blog} isDetailsPage={true} />
        </div>
        <div className="w-full md:w-4/12 xl:w-3/12">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">
            All Blogs
          </h2>
          <div className="flex flex-col gap-5">
            {allBlogs?.slice(0, 4).map((blog: IBlog) => (
              <BlogCard key={blog.id} blog={blog} isAdminInfo={true} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetails;
