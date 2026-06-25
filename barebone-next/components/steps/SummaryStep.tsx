"use client";

import React from "react";
import { useFormState } from "../../hooks/useFormState";
import { SummaryStepData } from "../../types";

interface SummaryStepProps {
  stepData: SummaryStepData;
}

export const SummaryStep: React.FC<SummaryStepProps> = ({ stepData }) => {
  const { selectedPlan, selectedAddons, billingType, setStep } = useFormState();

  const isYearly = billingType === "yearly";

  const planPrice = selectedPlan
    ? isYearly
      ? selectedPlan.yearlyPrice
      : selectedPlan.monthlyPrice
    : 0;

  const planPriceStr = selectedPlan
    ? isYearly
      ? `$${selectedPlan.yearlyPrice}/yr`
      : `$${selectedPlan.monthlyPrice}/mo`
    : "";

  const addonsTotal = selectedAddons.reduce((sum, addon) => {
    return sum + (isYearly ? addon.yearlyPrice : addon.monthlyPrice);
  }, 0);

  const grandTotal = planPrice + addonsTotal;
  const grandTotalStr = isYearly ? `$${grandTotal}/yr` : `$${grandTotal}/mo`;
  const billingPeriodLabel = isYearly ? "year" : "month";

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

      <div className="w-full">
        <div className="bg-[#f8f9ff] rounded-lg p-5 flex flex-col gap-4">
          {selectedPlan && (
            <div className="flex items-center justify-between border-b border-[#d6d9e6]/50 pb-4">
              <div>
                <h3 className="font-bold text-[#022959] text-base font-sans">
                  {selectedPlan.title} ({isYearly ? "Yearly" : "Monthly"})
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-sm text-[#9699ab] underline hover:text-[#483eff] transition-colors font-medium font-sans cursor-pointer mt-1"
                >
                  Change
                </button>
              </div>
              <span className="font-bold text-[#022959] text-base font-sans">
                {planPriceStr}
              </span>
            </div>
          )}

          {selectedAddons.length > 0 && (
            <div className="flex flex-col gap-3">
              {selectedAddons.map((addon) => {
                const addonPriceStr = isYearly
                  ? `+$${addon.yearlyPrice}/yr`
                  : `+$${addon.monthlyPrice}/mo`;

                return (
                  <div
                    key={addon.documentId}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-[#9699ab] font-medium font-sans">
                      {addon.title}
                    </span>
                    <span className="text-sm text-[#022959] font-medium font-sans">
                      {addonPriceStr}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-5 mt-4">
          <span className="text-sm text-[#9699ab] font-medium font-sans">
            Total (per {billingPeriodLabel})
          </span>
          <span className="text-lg md:text-xl font-bold text-[#483eff] font-sans">
            {grandTotalStr}
          </span>
        </div>
      </div>
    </div>
  );
};
