import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search-errors";

export default {
  keywordTooLong: "Klíčové slovo může mít nejvýše 100 znaků.",
  selectCountry: "Vyberte zemi ze seznamu.",
  cityTooLong: "Název města může mít nejvýše 100 znaků.",
  employerLength: "Název zaměstnavatele musí mít 2 až 100 znaků.",
  experienceFormat: (max: number) => `Zadejte praxi jako celý počet let od 0 do ${max}.`,
  selectOccupation: "Vyberte profesi ze seznamu.",
  selectIndustry: "Vyberte odvětví ze seznamu.",
  selectEmploymentType: "Vyberte typ úvazku ze seznamu.",
  salaryFormat: "Zadejte částku vyšší než 0 a nejvýše 9999999.99, například 2800 nebo 2800.50.",
  selectCurrency: "Vyberte měnu ze seznamu.",
  selectPayPeriod: "Vyberte výplatní období ze seznamu.",
  selectRecruitment: "Vyberte místní nebo zahraniční nábor.",
  currencyForSalary: "Vyberte měnu minimální mzdy.",
  periodForSalary: "Vyberte výplatní období minimální mzdy.",
  invalidCursor: "Odkaz na stránku není platný, proto se zobrazuje první stránka.",
} satisfies Translation<typeof en>;
