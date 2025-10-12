import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { IBlog } from "@/types/blog.interface";
import { createBlog } from "@/lib/api/blog";
import { showErrorToast, showSuccessToast } from "@/lib/toast";

export const useBlog = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IBlog>();

  const onSubmit = async (data: IBlog) => {
    try {
      await createBlog({ ...data, adminId: 3 });
      showSuccessToast("Blog created successfully!");
      reset();
      router.push("/dashboard/my-created-blogs");
    } catch {
      showErrorToast("Error creating blog");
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
