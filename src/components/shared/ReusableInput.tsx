import React from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { HTMLInputTypeAttribute } from "react";
import { FieldError, UseFormRegister } from "react-hook-form";
import { cn } from "@/lib/utils";

type ReusableInputProps = {
  label: string;
  name: string;
  type?: HTMLInputTypeAttribute;
  error?: FieldError;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  validation?: object;
};

const ReusableInput = ({
  label,
  name,
  type = "text",
  error,
  register,
  validation = {},
}: ReusableInputProps) => {
  return (
    <div className="space-y-3 w-full">
      <Label className="xl:text-lg" htmlFor={name}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={name}
          type={type}
          className={cn(
            "pl-3 pr-3 py-2 w-full border rounded",
            error && "border-red-500"
          )}
          {...register(name, validation)}
        />
      </div>
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default ReusableInput;
