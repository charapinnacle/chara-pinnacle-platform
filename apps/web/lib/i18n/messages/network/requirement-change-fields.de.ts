import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-change-fields";

export default {
  title: "Titel",
  workers_needed: "Anzahl der Arbeitskräfte",
  occupations: "Berufe",
  country_code: "Land",
  countries: "Weitere Zielländer",
  city_region: "Stadt oder Region",
  industry_code: "Branche",
  skills: "Fähigkeiten",
  experience_years: "Erfahrung",
  start_date: "Startdatum",
  duration_months: "Projektdauer",
  employment_type: "Beschäftigungsart",
  salary_min: "Mindestgehalt",
  salary_max: "Höchstgehalt",
  salary_currency: "Währung",
  salary_period: "Gehaltszeitraum",
  accommodation: "Unterkunft",
  work_permit_support: "Unterstützung bei der Arbeitserlaubnis",
  visa_support: "Visa-Unterstützung",
  recruitment_preference: "Gewünschte Bewerber",
  partner_need: "Personalpartner",
  closes_on: "Enddatum",
} satisfies Translation<typeof en>;
