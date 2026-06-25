"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import clsx from "clsx";

export const Sidebar: React.FC = () => {
  const { currentStep, formConfig } = useFormState();

  if (!formConfig || !formConfig.sidebar) {
    return null;
  }

  return (
    <aside className="w-full md:w-[274px] md:h-[568px] bg-gradient-to-br from-[#483eff] via-[#354ff1] to-[#022959] p-8 md:p-8 flex flex-row md:flex-col justify-center md:justify-start gap-4 md:gap-8 rounded-none md:rounded-xl overflow-hidden shrink-0 select-none">
      {formConfig.sidebar.map((step) => {
        const isActive =
          currentStep === step.stepNumber ||
          (currentStep === 5 && step.stepNumber === 4);

        return (
          <div
            key={step.id}
            className="flex items-center gap-4 text-left cursor-default"
          >
            <div
              className={clsx(
                "h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm border transition-all duration-300 font-sans",
                isActive
                  ? "bg-[#bfe2fd] text-[#022959] border-[#bfe2fd]"
                  : "bg-transparent text-white border-white/50"
              )}
            >
              {step.stepNumber}
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-[10px] text-white/50 font-bold tracking-widest font-sans uppercase">
                Step {step.stepNumber}
              </span>
              <span className="text-sm text-white font-bold tracking-wider font-sans uppercase mt-0.5">
                {step.title}
              </span>
            </div>
          </div>
        );
      })}
    </aside>
  );
};
