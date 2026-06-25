"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import { SelectPlanStepData } from "../../types";
import { RadioCard } from "../ui/RadioCard";
import { Toggle } from "../ui/Toggle";
import { getMediaUrl } from "../../lib/api";

interface SelectPlanStepProps {
  stepData: SelectPlanStepData;
}

export const SelectPlanStep: React.FC<SelectPlanStepProps> = ({ stepData }) => {
  const { plans, billingType, selectedPlan, setSelectedPlan, setBillingType } =
    useFormState();

  const handlePlanSelect = (planId: string) => {
    const plan = plans.find((p) => p.documentId === planId);
    if (plan) {
      setSelectedPlan(plan);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#022959] font-sans">
          {stepData.heading}
        </h2>
        <p className="text-sm md:text-base text-[#9699ab] font-medium font-sans mt-2">
          {stepData.description}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {plans.map((plan) => {
          const isSelected = selectedPlan?.documentId === plan.documentId;
          const priceStr =
            billingType === "monthly"
              ? `$${plan.monthlyPrice}/mo`
              : `$${plan.yearlyPrice}/yr`;
          const bonusStr = billingType === "yearly" ? "2 months free" : undefined;
          const iconUrl = getMediaUrl(plan.Icon?.url);

          return (
            <RadioCard
              key={plan.documentId}
              title={plan.title}
              price={priceStr}
              bonus={bonusStr}
              iconUrl={iconUrl}
              selected={isSelected}
              onClick={() => handlePlanSelect(plan.documentId)}
            />
          );
        })}
      </div>
      <div className="mt-2 w-full">
        <Toggle
          value={billingType}
          onChange={setBillingType}
          monthlyLabel={stepData.monthlyLable}
          yearlyLabel={stepData.yearlyLable}
        />
      </div>
    </div>
  );
};
