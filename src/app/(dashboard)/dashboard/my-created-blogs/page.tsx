import BlogTable from "@/components/tables/BlogTable";
import React from "react";

const MyCreatedBlogs = () => {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold mb-4">My Created Blogs</h1>
      <BlogTable />
    </div>
  );
};

export default MyCreatedBlogs;
