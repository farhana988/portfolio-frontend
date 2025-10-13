"use client";

import ReusableInput from "@/components/shared/ReusableInput";
import ReusableTextarea from "@/components/shared/ReusableTextarea";
import SubmitButton from "../buttons/SubmitButton";
import { useBlog } from "@/hooks/useBlog";
import { BlogFormProps } from "@/types/blog.interface";

const BlogForm = ({ blog, onSuccess }: BlogFormProps) => {
  const { register, handleSubmit, onSubmit, errors, isSubmitting } = useBlog({
    initialBlog: blog,
    onSuccess,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
      <div className="flex gap-5 flex-col md:flex-row">
        <ReusableInput
          label="Title"
          name="title"
          register={register}
          error={errors.title}
          validation={{ required: "Title is required" }}
        />
        <ReusableInput
          label="Thumbnail URL"
          name="thumbnail"
          type="url"
          register={register}
          error={errors.thumbnail}
          validation={{ required: "Thumbnail URL is required" }}
        />
      </div>
      <ReusableTextarea
        label="Description"
        name="description"
        register={register}
        error={errors.description}
        validation={{
          required: "Description is required",
          minLength: {
            value: 100,
            message: "Description must be at least 100 characters",
          },
        }}
      />

      <SubmitButton isSubmitting={isSubmitting}>
        {blog ? "Update Blog" : "Create Blog"}
      </SubmitButton>
    </form>
  );
};

export default BlogForm;
