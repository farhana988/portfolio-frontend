"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/lib/validation/loginSchema";
import ReusableInput from "@/components/shared/ReusableInput";
import { cn } from "@/lib/utils";
import { useLogin } from "@/hooks/useLogin";
import SpinnerButton from "../buttons/SpinnerButton";

const LoginForm = () => {
  const { login } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormValues) => login(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <ReusableInput
        label="Email"
        name="email"
        type="email"
        register={register}
        error={errors.email}
      />

      <ReusableInput
        label="Password"
        name="password"
        type="password"
        register={register}
        error={errors.password}
      />
      <div className="flex justify-end">
        <button
          type="submit"
          className={cn(" py-2 px-4 rounded transition border mt-5 lg:mt-10 ", {
            "opacity-70 pointer-events-none": isSubmitting,
          })}
        >
          {isSubmitting ? <SpinnerButton /> : "Login"}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
