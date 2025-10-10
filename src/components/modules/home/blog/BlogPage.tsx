import ButtonLink from "@/components/buttons/ButtonLink";
import BlogCard from "@/components/cards/BlogCard";
import Heading from "@/components/shared/Heading";
import { fetchBlogs } from "@/lib/api/blog";
import { BlogPageProps, IBlog } from "@/types/blog.interface";

const BlogPage = async ({ isHomePage = false }: BlogPageProps) => {
  const blogs = await fetchBlogs();
  const blogsToShow = isHomePage ? blogs?.slice(0, 3) : blogs;

  return (
    <>
      <Heading ti1="My" ti2=" Blog" ti3="s" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {blogsToShow?.map((blog: IBlog) => (
          <BlogCard key={blog.id} blog={blog} showReadMore />
        ))}
      </div>
      {isHomePage && (
        <div className="mt-8 text-center flex justify-end">
          <ButtonLink href="/blog">Show All Blogs</ButtonLink>
        </div>
      )}
    </>
  );
};

export default BlogPage;
