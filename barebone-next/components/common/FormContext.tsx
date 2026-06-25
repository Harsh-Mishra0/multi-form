"use client";

import React, { createContext, useState, useCallback } from "react";
import {
  FormContextType,
  PersonalInfoFormInput,
  StrapiPlan,
  StrapiAddon,
  StrapiMultiStepForm,
} from "../../types";

export const FormContext = createContext<FormContextType | undefined>(undefined);

interface FormProviderProps {
  children: React.ReactNode;
  formConfig: StrapiMultiStepForm;
  plans: StrapiPlan[];
  addons: StrapiAddon[];
}

export const FormProvider: React.FC<FormProviderProps> = ({
  children,
  formConfig,
  plans,
  addons,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [personalInfo, setPersonalInfoState] = useState<PersonalInfoFormInput>({
    name: "",
    email: "",
    number: "",
  });
  const [billingType, setBillingType] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<StrapiPlan | null>(
    plans[0] || null
  );
  const [selectedAddons, setSelectedAddons] = useState<StrapiAddon[]>([]);
  const [isStep1Valid, setIsStep1Valid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setPersonalInfo = useCallback((info: PersonalInfoFormInput) => {
    setPersonalInfoState(info);
  }, []);

  const toggleAddon = useCallback((addon: StrapiAddon) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.documentId === addon.documentId);
      if (exists) {
        return prev.filter((a) => a.documentId !== addon.documentId);
      }
      return [...prev, addon];
    });
  }, []);

  const goToNextStep = useCallback(() => {
    setCurrentStep((prev) => {
      const totalSteps = formConfig.steps.length;
      return prev < totalSteps ? prev + 1 : prev;
    });
  }, [formConfig]);

  const goToPrevStep = useCallback(() => {
    setCurrentStep((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const setStep = useCallback((step: number) => {
    setCurrentStep(step);
  }, []);

  return (
    <FormContext.Provider
      value={{
        currentStep,
        personalInfo,
        billingType,
        selectedPlan,
        selectedAddons,
        formConfig,
        plans,
        addons,
        setPersonalInfo,
        setBillingType,
        setSelectedPlan,
        toggleAddon,
        goToNextStep,
        goToPrevStep,
        setStep,
        isStep1Valid,
        setIsStep1Valid,
        isSubmitting,
        setIsSubmitting,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
