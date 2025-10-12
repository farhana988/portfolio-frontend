import React from "react";
import { Label } from "../ui/label";
import { FieldError, UseFormRegister } from "react-hook-form";
import { cn } from "@/lib/utils";

type ReusableTextareaProps = {
  label: string;
  name: string;
  rows?: number;
  error?: FieldError;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  validation?: object;
};

const ReusableTextarea = ({
  label,
  name,
  rows = 3,
  error,
  register,
  validation = {},
}: ReusableTextareaProps) => {
  return (
    <div className="space-y-3 w-full">
      <Label className="xl:text-lg" htmlFor={name}>
        {label}
      </Label>
      <div className="relative">
        <textarea
          id={name}
          rows={rows}
          className={cn(
            "pl-3 pr-3 py-2 w-full border rounded resize-none",
            error && "border-red-500"
          )}
          {...register(name, validation)}
        />
      </div>
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default ReusableTextarea;
