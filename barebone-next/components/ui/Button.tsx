import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  variant?: "primary" | "secondary" | "success";
}

export const Button: React.FC<ButtonProps> = ({
  text,
  children,
  variant = "primary",
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled}
      className={clsx(
        "rounded-lg py-3 px-6 font-medium text-sm transition-all duration-200 select-none",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        {
          "bg-[#022959] text-white enabled:hover:bg-[#173d6d] enabled:active:scale-98":
            variant === "primary",
          "text-[#9699ab] bg-transparent enabled:hover:text-[#022959]":
            variant === "secondary",
          "bg-[#483eff] text-white shadow-sm enabled:hover:bg-[#6259ff] enabled:active:scale-98":
            variant === "success",
        },
        className
      )}
      {...props}
    >
      {text || children}
    </button>
  );
};
