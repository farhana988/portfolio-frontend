import React, { ReactNode } from "react";
import SpinnerButton from "./SpinnerButton";
import { cn } from "@/lib/utils";

interface SubmitButtonProps {
  isSubmitting: boolean;
  children: ReactNode;
}

const SubmitButton = ({ isSubmitting, children }: SubmitButtonProps) => {
  return (
    <div className="flex justify-end">
      <button
        type="submit"
        className={cn("py-2 px-4 rounded transition border mt-5 lg:mt-10", {
          "opacity-70 pointer-events-none": isSubmitting,
        })}
      >
        {isSubmitting ? <SpinnerButton /> : children}
      </button>
    </div>
  );
};

export default SubmitButton;
