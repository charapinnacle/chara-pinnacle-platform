import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-change-fields";

export default {
  title: "Tytuł",
  workers_needed: "Liczba pracowników",
  occupations: "Zawody",
  country_code: "Kraj",
  countries: "Dodatkowe kraje docelowe",
  city_region: "Miasto lub region",
  industry_code: "Branża",
  skills: "Umiejętności",
  experience_years: "Doświadczenie",
  start_date: "Data rozpoczęcia",
  duration_months: "Czas trwania projektu",
  employment_type: "Rodzaj zatrudnienia",
  salary_min: "Wynagrodzenie minimalne",
  salary_max: "Wynagrodzenie maksymalne",
  salary_currency: "Waluta",
  salary_period: "Okres wynagrodzenia",
  accommodation: "Zakwaterowanie",
  work_permit_support: "Pomoc w uzyskaniu zezwolenia na pracę",
  visa_support: "Pomoc wizowa",
  recruitment_preference: "Preferowani kandydaci",
  partner_need: "Partnerzy kadrowi",
  closes_on: "Data zamknięcia",
} satisfies Translation<typeof en>;
