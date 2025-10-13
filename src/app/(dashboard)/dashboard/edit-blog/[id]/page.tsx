import BlogForm from "@/components/forms/BlogForm";
import Heading from "@/components/shared/Heading";
import { fetchBlogById } from "@/lib/api/blog";

const EditBlog = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await fetchBlogById(id);
  return (
    <div className="max-w-xl mx-auto">
      <Heading ti1="Ed" ti2="it Bl" ti3="og" />
      <BlogForm blog={blog} />
    </div>
  );
};

export default EditBlog;
