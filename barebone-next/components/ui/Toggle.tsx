import React from "react";
import clsx from "clsx";

interface ToggleProps {
  value: "monthly" | "yearly";
  onChange: (value: "monthly" | "yearly") => void;
  monthlyLabel: string;
  yearlyLabel: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  value,
  onChange,
  monthlyLabel,
  yearlyLabel,
}) => {
  const isYearly = value === "yearly";

  const handleToggle = () => {
    onChange(isYearly ? "monthly" : "yearly");
  };

  return (
    <div className="flex items-center justify-center gap-6 bg-[#f8f9ff] py-3 rounded-lg w-full">
      <span
        className={clsx("text-sm font-medium transition-colors font-sans", {
          "text-[#022959]": !isYearly,
          "text-[#9699ab]": isYearly,
        })}
      >
        {monthlyLabel}
      </span>
      <button
        type="button"
        onClick={handleToggle}
        className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-[#022959] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-[#483eff]"
      >
        <span
          className={clsx(
            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
            isYearly ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
      <span
        className={clsx("text-sm font-medium transition-colors font-sans", {
          "text-[#022959]": isYearly,
          "text-[#9699ab]": !isYearly,
        })}
      >
        {yearlyLabel}
      </span>
    </div>
  );
};
