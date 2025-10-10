import AboutMePage from "@/components/modules/home/about-me/AboutMePage";
import BlogPage from "@/components/modules/home/blog/BlogPage";
import ProjectPage from "@/components/modules/home/project/ProjectPage";
import React from "react";

const page = () => {
  return (
    <div>
      <AboutMePage />
      <BlogPage isHomePage={true} />
      <ProjectPage />
    </div>
  );
};

export default page;
