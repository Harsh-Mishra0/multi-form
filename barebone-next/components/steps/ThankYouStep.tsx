"use client";

import React from "react";
import { ThankYouStepData } from "../../types";

interface ThankYouStepProps {
  stepData: ThankYouStepData;
}

export const ThankYouStep: React.FC<ThankYouStepProps> = ({ stepData }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 md:py-16 select-none">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f98b8b]/15 text-[#f98b8b] mb-8">
        <svg
          className="h-12 w-12 text-[#f98b8b]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" fill="#f98b8b" stroke="none" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 12.5l2.5 2.5 5-5"
            stroke="white"
            strokeWidth="3"
          />
        </svg>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-[#022959] font-sans">
        {stepData.heading}
      </h2>
      <p className="text-sm md:text-base text-[#9699ab] font-medium font-sans mt-4 max-w-[450px] leading-relaxed">
        {stepData.description}
      </p>
    </div>
  );
};
