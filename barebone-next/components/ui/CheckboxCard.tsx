import React from "react";
import clsx from "clsx";

interface CheckboxCardProps {
  title: string;
  description: string;
  price: string;
  selected: boolean;
  onChange: () => void;
}

export const CheckboxCard: React.FC<CheckboxCardProps> = ({
  title,
  description,
  price,
  selected,
  onChange,
}) => {
  return (
    <button
      type="button"
      onClick={onChange}
      className={clsx(
        "flex items-center justify-between p-4 md:p-5 border rounded-xl cursor-pointer w-full text-left transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#483eff] select-none",
        selected
          ? "border-[#483eff] bg-[#eeeefd]/30 ring-1 ring-[#483eff]"
          : "border-[#d6d9e6] hover:border-[#483eff] bg-white"
      )}
    >
      <div className="flex items-center gap-4 md:gap-6">
        <div
          className={clsx(
            "flex h-5 w-5 items-center justify-center rounded border transition-colors",
            selected
              ? "border-[#483eff] bg-[#483eff] text-white"
              : "border-[#d6d9e6] bg-white"
          )}
        >
          {selected && (
            <svg
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="3"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
        <div>
          <h3 className="font-bold text-[#022959] text-sm md:text-base font-sans">
            {title}
          </h3>
          <p className="text-xs md:text-sm text-[#9699ab] font-medium font-sans mt-0.5">
            {description}
          </p>
        </div>
      </div>
      <span className="text-xs md:text-sm text-[#483eff] font-medium font-sans">
        {price}
      </span>
    </button>
  );
};
