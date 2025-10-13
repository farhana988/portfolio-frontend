import BlogForm from "@/components/forms/BlogForm";
import Heading from "@/components/shared/Heading";

const CreateBlog = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <Heading ti1="Cre" ti2="ate Bl" ti3="og" />
      <BlogForm />
    </div>
  );
};

export default CreateBlog;
