import { useContext } from "react";
import { FormContext } from "../components/common/FormContext";

export function useFormState() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormState must be used within a FormProvider");
  }
  return context;
}
