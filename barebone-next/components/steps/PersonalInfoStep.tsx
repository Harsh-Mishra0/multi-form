"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormState } from "../../hooks/useFormState";
import { personalInfoSchema } from "../../schemas/formSchema";
import { PersonalInfoFormInput, PersonalInfoStepData } from "../../types";
import { Input } from "../ui/Input";

interface PersonalInfoStepProps {
  stepData: PersonalInfoStepData;
}

export const PersonalInfoStep: React.FC<PersonalInfoStepProps> = ({
  stepData,
}) => {
  const { personalInfo, setPersonalInfo, setIsStep1Valid, goToNextStep } =
    useFormState();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoFormInput>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
    mode: "onChange",
  });

  const onSubmit = (data: PersonalInfoFormInput) => {
    setPersonalInfo(data);
    setIsStep1Valid(true);
    goToNextStep();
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
      <form
        id="personal-info-form"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {stepData.fields.map((field) => {
          const fieldName = field.name as keyof PersonalInfoFormInput;
          return (
            <Input
              key={field.id}
              id={field.name}
              label={field.lable}
              placeholder={field.placeholder}
              type={field.type}
              error={errors[fieldName]?.message}
              {...register(fieldName)}
            />
          );
        })}
      </form>
    </div>
  );
};
