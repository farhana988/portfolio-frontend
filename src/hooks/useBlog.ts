import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { IBlog } from "@/types/blog.interface";
import { createBlog, fetchBlogs, updateBlog } from "@/lib/api/blog";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { useEffect, useState } from "react";

interface UseBlogProps {
  initialBlog?: IBlog;
  onSuccess?: (blog: IBlog) => void;
}

export const useBlog = ({ initialBlog, onSuccess }: UseBlogProps = {}) => {
  const router = useRouter();
  const [blogs, setBlogs] = useState<IBlog[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<IBlog>({
    defaultValues: initialBlog || undefined,
  });
  useEffect(() => {
    const getBlogs = async () => {
      const data = await fetchBlogs();
      setBlogs(data);
    };

    getBlogs();
  }, []);

  const removeBlogById = (id: number) => {
    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  useEffect(() => {
    if (initialBlog) {
      setValue("title", initialBlog.title);
      setValue("description", initialBlog.description);
      setValue("thumbnail", initialBlog.thumbnail);
    }
  }, [initialBlog, setValue]);

  const onSubmit = async (data: IBlog) => {
    try {
      let result: IBlog;

      if (initialBlog?.id) {
        const updateData = {
          title: data.title,
          description: data.description,
        };

        result = await updateBlog(initialBlog.id, updateData);
        showSuccessToast("Blog updated successfully!");
      } else {
        result = await createBlog({ ...data, adminId: 1 });
        showSuccessToast("Blog created successfully!");
        reset();
      }

      if (onSuccess) {
        onSuccess(result);
      } else {
        router.push("/dashboard/my-created-blogs");
      }
    } catch (error) {
      console.error(error);
      showErrorToast(`Error ${initialBlog?.id ? "updating" : "creating"} blog`);
    }
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    blogs,
    removeBlogById,
  };
};
