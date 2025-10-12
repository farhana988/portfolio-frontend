import BlogForm from "@/components/forms/BlogForm";

const CreateBlog = () => {
  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-6">Create Blog</h2>
      <BlogForm />
    </div>
  );
};

export default CreateBlog;
