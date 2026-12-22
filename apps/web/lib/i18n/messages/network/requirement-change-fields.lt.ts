import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-change-fields";

export default {
  title: "Pavadinimas",
  workers_needed: "Darbuotojų skaičius",
  occupations: "Profesijos",
  country_code: "Šalis",
  countries: "Papildomos paskirties šalys",
  city_region: "Miestas arba regionas",
  industry_code: "Sektorius",
  skills: "Įgūdžiai",
  experience_years: "Patirtis",
  start_date: "Pradžios data",
  duration_months: "Projekto trukmė",
  employment_type: "Įdarbinimo tipas",
  salary_min: "Minimalus atlyginimas",
  salary_max: "Maksimalus atlyginimas",
  salary_currency: "Valiuta",
  salary_period: "Mokėjimo laikotarpis",
  accommodation: "Apgyvendinimas",
  work_permit_support: "Pagalba gaunant leidimą dirbti",
  visa_support: "Pagalba gaunant vizą",
  recruitment_preference: "Pageidaujami kandidatai",
  partner_need: "Darbo jėgos partneriai",
  closes_on: "Uždarymo data",
} satisfies Translation<typeof en>;
