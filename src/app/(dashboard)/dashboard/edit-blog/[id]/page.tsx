import BlogForm from "@/components/forms/BlogForm";
import { fetchBlogById } from "@/lib/api/blog";

const EditBlog = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await fetchBlogById(id);
  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-6">Edit Blog</h2>
      <BlogForm blog={blog} />
    </div>
  );
};

export default EditBlog;
