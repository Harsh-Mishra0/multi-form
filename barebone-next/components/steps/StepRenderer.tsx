"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import { PersonalInfoStep } from "./PersonalInfoStep";
import { SelectPlanStep } from "./SelectPlanStep";
import { AddonStep } from "./AddonStep";
import { SummaryStep } from "./SummaryStep";
import { ThankYouStep } from "./ThankYouStep";

export const StepRenderer: React.FC = () => {
  const { currentStep, formConfig } = useFormState();

  if (!formConfig || !formConfig.steps || formConfig.steps.length === 0) {
    return null;
  }

  const stepData = formConfig.steps[currentStep - 1];
  if (!stepData) {
    return null;
  }

  switch (stepData.__component) {
    case "steps.personal-info":
      return <PersonalInfoStep stepData={stepData} />;
    case "steps.select-plan":
      return <SelectPlanStep stepData={stepData} />;
    case "steps.addon":
      return <AddonStep stepData={stepData} />;
    case "steps.summary":
      return <SummaryStep stepData={stepData} />;
    case "steps.thank-you":
      return <ThankYouStep stepData={stepData} />;
    default:
      return null;
  }
};
