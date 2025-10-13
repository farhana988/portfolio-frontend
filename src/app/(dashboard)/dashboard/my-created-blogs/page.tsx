import Heading from "@/components/shared/Heading";
import BlogTable from "@/components/tables/BlogTable";
import React from "react";

const MyCreatedBlogs = () => {
  return (
    <>
      <Heading ti1="My " ti2="Created " ti3=" Blogs" />
      <BlogTable />
    </>
  );
};

export default MyCreatedBlogs;
