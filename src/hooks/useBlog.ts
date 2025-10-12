import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { IBlog } from "@/types/blog.interface";
import { createBlog, updateBlog } from "@/lib/api/blog";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { useEffect } from "react";

interface UseBlogProps {
  initialBlog?: IBlog;
  onSuccess?: (blog: IBlog) => void;
}

export const useBlog = ({ initialBlog, onSuccess }: UseBlogProps = {}) => {
  const router = useRouter();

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
    if (initialBlog) {
      setValue("title", initialBlog.title);
      setValue("description", initialBlog.description);
      // Add other fields if any
    }
  }, [initialBlog, setValue]);

  const onSubmit = async (data: IBlog) => {
    try {
      let result: IBlog;

      if (initialBlog?.id) {
        // Extract only editable fields
        const updateData = {
          title: data.title,
          description: data.description,
        };

        result = await updateBlog(initialBlog.id, updateData);
        showSuccessToast("Blog updated successfully!");
      } else {
        result = await createBlog({ ...data, adminId: 3 });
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
  };
};
