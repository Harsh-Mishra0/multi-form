"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import { AddonStepData } from "../../types";
import { CheckboxCard } from "../ui/CheckboxCard";

interface AddonStepProps {
  stepData: AddonStepData;
}

export const AddonStep: React.FC<AddonStepProps> = ({ stepData }) => {
  const { addons, billingType, selectedAddons, toggleAddon } = useFormState();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#022959] font-sans">
          {stepData.heading}
        </h2>
        <p className="text-sm md:text-base text-[#9699ab] font-medium font-sans mt-2">
          {stepData.discription}
        </p>
      </div>
      <div className="flex flex-col gap-4 w-full">
        {addons.map((addon) => {
          const isSelected = selectedAddons.some(
            (a) => a.documentId === addon.documentId
          );
          const priceStr =
            billingType === "monthly"
              ? `+$${addon.monthlyPrice}/mo`
              : `+$${addon.yearlyPrice}/yr`;

          return (
            <CheckboxCard
              key={addon.documentId}
              title={addon.title}
              description={addon.description}
              price={priceStr}
              selected={isSelected}
              onChange={() => toggleAddon(addon)}
            />
          );
        })}
      </div>
    </div>
  );
};
