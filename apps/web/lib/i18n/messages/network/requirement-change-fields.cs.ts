import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-change-fields";

export default {
  title: "Název",
  workers_needed: "Počet pracovníků",
  occupations: "Profese",
  country_code: "Země",
  countries: "Další cílové země",
  city_region: "Město nebo region",
  industry_code: "Odvětví",
  skills: "Dovednosti",
  experience_years: "Praxe",
  start_date: "Datum nástupu",
  duration_months: "Doba trvání projektu",
  employment_type: "Typ úvazku",
  salary_min: "Minimální mzda",
  salary_max: "Maximální mzda",
  salary_currency: "Měna",
  salary_period: "Období výplaty",
  accommodation: "Ubytování",
  work_permit_support: "Podpora při získání pracovního povolení",
  visa_support: "Podpora při získání víza",
  recruitment_preference: "Preferovaní uchazeči",
  partner_need: "Partneři pro pracovní sílu",
  closes_on: "Datum uzávěrky",
} satisfies Translation<typeof en>;
