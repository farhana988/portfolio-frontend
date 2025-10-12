"use client";

import React from "react";
import ReusableInput from "@/components/shared/ReusableInput";
import ReusableTextarea from "@/components/shared/ReusableTextarea";
import SubmitButton from "../buttons/SubmitButton";
import { useBlog } from "@/hooks/useBlog";

const BlogForm = () => {
  const { register, handleSubmit, onSubmit, errors, isSubmitting } = useBlog();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <ReusableInput
        label="Title"
        name="title"
        register={register}
        error={errors.title}
        validation={{ required: "Title is required" }}
      />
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

      <SubmitButton isSubmitting={isSubmitting}> Submit</SubmitButton>
    </form>
  );
};

export default BlogForm;
