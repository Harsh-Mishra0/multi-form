"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import { Button } from "../ui/Button";

export const Navigation: React.FC = () => {
  const {
    currentStep,
    isStep1Valid,
    selectedPlan,
    goToNextStep,
    goToPrevStep,
    formConfig,
    isSubmitting,
    setIsSubmitting,
    setStep,
  } = useFormState();

  if (!formConfig || currentStep === 5) {
    return null;
  }

  const nextButtonConfig = formConfig.nextButton[0];
  const backButtonConfig = formConfig.backButton[0];
  const confirmButtonConfig = formConfig.confirmButton[0];

  const isStep1 = currentStep === 1;
  const isLastStep = currentStep === 4;

  const handleNext = () => {
    goToNextStep();
  };

  const handleConfirm = () => {
    if (!isStep1Valid || !selectedPlan) {
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(5);
    }, 800);
  };

  const isNextDisabled = isSubmitting;
  const isConfirmDisabled =
    isSubmitting ||
    !isStep1Valid ||
    !selectedPlan ||
    (confirmButtonConfig?.disabled ?? false);

  return (
    <div className="flex items-center justify-between w-full mt-auto pt-6 border-t border-slate-100 md:border-t-0 md:pt-0">
      <div>
        {!isStep1 && (
          <Button
            type="button"
            variant={backButtonConfig?.variant || "secondary"}
            onClick={goToPrevStep}
            disabled={isSubmitting}
            text={backButtonConfig?.text || "Go Back"}
          />
        )}
      </div>

      <div>
        {isLastStep ? (
          <Button
            type="button"
            variant={confirmButtonConfig?.variant || "success"}
            onClick={handleConfirm}
            disabled={isConfirmDisabled}
            text={
              isSubmitting
                ? "Submitting..."
                : confirmButtonConfig?.text || "Confirm"
            }
          />
        ) : (
          <Button
            type={isStep1 ? "submit" : "button"}
            form={isStep1 ? "personal-info-form" : undefined}
            variant={nextButtonConfig?.variant || "primary"}
            onClick={isStep1 ? undefined : handleNext}
            disabled={isNextDisabled}
            text={nextButtonConfig?.text || "Next Step"}
          />
        )}
      </div>
    </div>
  );
};
