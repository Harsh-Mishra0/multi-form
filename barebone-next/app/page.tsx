import React from "react";
import { FormProvider } from "../components/common/FormContext";
import { Sidebar } from "../components/sidebar/Sidebar";
import { StepRenderer } from "../components/steps/StepRenderer";
import { Navigation } from "../components/common/Navigation";
import { getForm, getPlans, getAddons } from "../services/formService";
import { StrapiMultiStepForm, StrapiPlan, StrapiAddon } from "../types";

export const dynamic = "force-dynamic";

export default async function Home() {
  let formConfig: StrapiMultiStepForm | null = null;
  let plans: StrapiPlan[] = [];
  let addons: StrapiAddon[] = [];
  let error: string | null = null;

  try {
    const [formData, plansData, addonsData] = await Promise.all([
      getForm(),
      getPlans(),
      getAddons(),
    ]);

    formConfig = formData;
    plans = plansData;
    addons = addonsData;
  } catch (err) {
    error =
      err instanceof Error ? err.message : "Failed to load form configuration";
  }

  if (error || !formConfig) {
    return (
      <main className="min-h-screen bg-[#f8f9ff] flex items-center justify-center p-6 select-none font-sans">
        <div className="max-w-md w-full bg-white border border-[#ed3548]/20 rounded-2xl p-8 text-center shadow-lg">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ed3548]/10 text-[#ed3548] mx-auto mb-4">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#022959]">Connection Error</h1>
          <p className="text-sm text-[#9699ab] mt-3 leading-relaxed">
            {error || "Unable to fetch form settings from the backend CMS."}
          </p>
          <p className="text-xs text-[#9699ab]/70 mt-4">
            Verify that Strapi v5 is running and is accessible on localhost.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f9ff] flex flex-col md:items-center md:justify-center p-0 md:p-6 font-sans">
      <FormProvider formConfig={formConfig} plans={plans} addons={addons}>
        <div className="w-full max-w-[940px] bg-white rounded-none md:rounded-2xl shadow-none md:shadow-xl p-0 md:p-4 flex flex-col md:flex-row gap-0 md:gap-12 min-h-screen md:min-h-[568px] relative">
          <Sidebar />
          <div className="flex-1 flex flex-col justify-between px-6 py-8 md:px-0 md:py-4 md:pr-10 bg-white md:bg-transparent -mt-[72px] md:mt-0 rounded-2xl md:rounded-none mx-4 md:mx-0 shadow-lg md:shadow-none z-10">
            <div className="flex-1 flex flex-col justify-center">
              <StepRenderer />
            </div>
            <Navigation />
          </div>
        </div>
      </FormProvider>
    </main>
  );
}
