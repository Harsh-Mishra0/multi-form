import { api } from "../lib/api";
import {
  StrapiMultiStepForm,
  StrapiPlan,
  StrapiAddon,
  StrapiSingleResponse,
  StrapiListResponse,
} from "../types";

export async function getForm(): Promise<StrapiMultiStepForm> {
  const res = await api.get<StrapiSingleResponse<StrapiMultiStepForm>>(
    "/api/multi-step-form?populate[steps][populate]=*&populate[sidebar]=*&populate[nextButton]=*&populate[backButton]=*&populate[confirmButton]=*"
  );
  return res.data.data;
}

export async function getPlans(): Promise<StrapiPlan[]> {
  const res = await api.get<StrapiListResponse<StrapiPlan>>(
    "/api/plans?populate=*"
  );
  return res.data.data;
}

export async function getAddons(): Promise<StrapiAddon[]> {
  const res = await api.get<StrapiListResponse<StrapiAddon>>(
    "/api/addons?populate=*"
  );
  return res.data.data;
}
