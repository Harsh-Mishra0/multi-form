import React from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="flex flex-col w-full gap-1">
        <div className="flex justify-between items-center">
          <label
            htmlFor={id}
            className="text-[#022959] text-sm font-medium font-sans"
          >
            {label}
          </label>
          {error && (
            <span className="text-[#ed3548] text-xs font-bold font-sans">
              {error}
            </span>
          )}
        </div>
        <input
          id={id}
          ref={ref}
          className={clsx(
            "w-full border rounded-lg py-3 px-4 text-[#022959] font-medium placeholder:text-[#9699ab] text-sm focus:outline-none focus:ring-1 focus:ring-[#483eff] transition-all",
            error
              ? "border-[#ed3548] focus:ring-[#ed3548]"
              : "border-[#d6d9e6] focus:border-[#483eff]",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
