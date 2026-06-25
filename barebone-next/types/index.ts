export interface StrapiButton {
  id: number;
  text: string;
  variant: "primary" | "secondary" | "success";
  disabled: boolean | null;
}

export interface StrapiSidebarStep {
  id: number;
  stepNumber: number;
  title: string;
}

export interface StrapiFormField {
  id: number;
  lable: string;
  placeholder: string;
  name: string;
  type: "text" | "email" | "tel";
  required: boolean;
}

export interface PersonalInfoStepData {
  id: number;
  __component: "steps.personal-info";
  heading: string;
  description: string;
  fields: StrapiFormField[];
}

export interface SelectPlanStepData {
  id: number;
  __component: "steps.select-plan";
  heading: string;
  description: string;
  monthlyLable: string;
  yearlyLable: string;
}

export interface AddonStepData {
  id: number;
  __component: "steps.addon";
  heading: string;
  discription: string;
}

export interface SummaryStepData {
  id: number;
  __component: "steps.summary";
  heading: string;
  discription: string;
}

export interface ThankYouStepData {
  id: number;
  __component: "steps.thank-you";
  heading: string;
  description: string;
}

export type StrapiStep =
  | PersonalInfoStepData
  | SelectPlanStepData
  | AddonStepData
  | SummaryStepData
  | ThankYouStepData;

export interface StrapiMultiStepForm {
  id: number;
  documentId: string;
  title: string;
  sidebar: StrapiSidebarStep[];
  nextButton: StrapiButton[];
  backButton: StrapiButton[];
  confirmButton: StrapiButton[];
  steps: StrapiStep[];
}

export interface StrapiPlanIcon {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: unknown | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
}

export interface StrapiPlan {
  id: number;
  documentId: string;
  title: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  Icon: StrapiPlanIcon;
}

export interface StrapiAddon {
  id: number;
  documentId: string;
  title: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: Record<string, unknown>;
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface PersonalInfoFormInput {
  name: string;
  email: string;
  number: string;
}

export interface FormContextType {
  currentStep: number;
  personalInfo: PersonalInfoFormInput;
  billingType: "monthly" | "yearly";
  selectedPlan: StrapiPlan | null;
  selectedAddons: StrapiAddon[];
  formConfig: StrapiMultiStepForm | null;
  plans: StrapiPlan[];
  addons: StrapiAddon[];
  setPersonalInfo: (info: PersonalInfoFormInput) => void;
  setBillingType: (type: "monthly" | "yearly") => void;
  setSelectedPlan: (plan: StrapiPlan | null) => void;
  toggleAddon: (addon: StrapiAddon) => void;
  goToNextStep: () => void;
  goToPrevStep: () => void;
  setStep: (step: number) => void;
  isStep1Valid: boolean;
  setIsStep1Valid: (valid: boolean) => void;
  isSubmitting: boolean;
  setIsSubmitting: (submitting: boolean) => void;
}
