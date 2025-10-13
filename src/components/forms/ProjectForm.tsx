"use client";

import ReusableInput from "../shared/ReusableInput";
import { useProject } from "@/hooks/useProject";
import SubmitButton from "../buttons/SubmitButton";
import { ProjectFormProps } from "@/types/project.interface";
import ReusableTextarea from "../shared/ReusableTextarea";
import { FieldError } from "react-hook-form";

const ProjectForm = ({ project, onSuccess }: ProjectFormProps) => {
  const { register, handleSubmit, onSubmit, errors, isSubmitting } = useProject(
    {
      initialProject: project,
      onSuccess,
    }
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
      <div className="flex gap-5 flex-col md:flex-row">
        <ReusableInput
          label="Project Name"
          name="name"
          register={register}
          error={errors.name}
          validation={{ required: "Project name is required" }}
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
      <div className="flex gap-5 flex-col md:flex-row">
        <ReusableInput
          label="Live Site URL"
          name="liveLink"
          register={register}
          error={errors.liveLink}
          validation={{
            required: "Live link is required",
            pattern: {
              value: /^(https?:\/\/[^\s$.?#].[^\s]*)$/i,
              message: "Enter a valid URL",
            },
          }}
        />
        <ReusableInput
          label="GitHub Repository URL"
          name="githubLink"
          register={register}
          error={errors.githubLink}
          validation={{
            required: "GitHub link is required",
            pattern: {
              value: /^(https?:\/\/[^\s$.?#].[^\s]*)$/i,
              message: "Enter a valid URL",
            },
          }}
        />
      </div>
      <div className="flex gap-5 flex-col md:flex-row">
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
        <ReusableTextarea
          label="Technologies (comma-separated)"
          name="technologies"
          register={register}
          error={errors.technologies as FieldError}
          validation={{ required: "Please list technologies used" }}
        />
      </div>
      <div className="flex gap-5 flex-col md:flex-row">
        <ReusableTextarea
          label="Features (one per line)"
          name="features"
          register={register}
          error={errors.features as FieldError}
          validation={{ required: "Please list features" }}
        />

        <ReusableTextarea
          label="Challenges (one per line)"
          name="challenges"
          register={register}
          error={errors.challenges as FieldError}
          validation={{ required: "Please list challenges" }}
        />
      </div>
      <SubmitButton isSubmitting={isSubmitting}>
        {project ? "Update Project" : "Add Project"}
      </SubmitButton>
    </form>
  );
};

export default ProjectForm;
