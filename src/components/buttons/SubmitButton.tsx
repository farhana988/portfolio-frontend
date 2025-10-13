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
        disabled={isSubmitting}
        className={cn(
          "py-1.5 px-8 rounded rounded-tr-2xl rounded-bl-2xl font-semibold shadow-lg",
          "bg-gradient-to-r from-[#ff6f61] to-[#b84438] hover:from-[#e65a4c] hover:to-[#8b3327]",
          {
            "opacity-70 pointer-events-none": isSubmitting,
          }
        )}
      >
        {isSubmitting ? <SpinnerButton /> : children}
      </button>
    </div>
  );
};

export default SubmitButton;
