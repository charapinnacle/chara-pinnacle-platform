import { defineMessages } from "@/lib/i18n/messages";

// The fields of a workforce requirement that partners are shown, named as the change history and the change notices name
// them (FR-M2 step Edit). The English names stay in lib/requirements/change-fields.ts for the emails, which import nothing.
export const en = {
  title: "Title",
  workers_needed: "Number of workers",
  occupations: "Occupations",
  country_code: "Country",
  countries: "Further destination countries",
  city_region: "City or region",
  industry_code: "Industry",
  skills: "Skills",
  experience_years: "Experience",
  start_date: "Start date",
  duration_months: "Project duration",
  employment_type: "Employment type",
  salary_min: "Salary minimum",
  salary_max: "Salary maximum",
  salary_currency: "Currency",
  salary_period: "Pay period",
  accommodation: "Accommodation",
  work_permit_support: "Work permit support",
  visa_support: "Visa support",
  recruitment_preference: "Recruitment preference",
  partner_need: "Workforce partners",
  closes_on: "Closing date",
};

export const requirementChangeFieldTexts = await defineMessages(en, {
  lt: () => import("./requirement-change-fields.lt"),
  ar: () => import("./requirement-change-fields.ar"),
  pl: () => import("./requirement-change-fields.pl"),
  cs: () => import("./requirement-change-fields.cs"),
  de: () => import("./requirement-change-fields.de"),
});
