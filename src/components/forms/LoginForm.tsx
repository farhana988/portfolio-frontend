"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/lib/validation/loginSchema";
import ReusableInput from "@/components/shared/ReusableInput";
import { useLogin } from "@/hooks/useLogin";
import SubmitButton from "../buttons/SubmitButton";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const LoginForm = () => {
  const { login } = useLogin();
  const [showPassword, setShowPassword] = useState<boolean>(false);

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

      <div
        className="relative
      "
      >
        <ReusableInput
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          register={register}
          error={errors.password}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>
      <div className="flex justify-end">
        <SubmitButton isSubmitting={isSubmitting}>Login</SubmitButton>
      </div>
    </form>
  );
};

export default LoginForm;
