import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search-errors";

export default {
  keywordTooLong: "Das Stichwort darf höchstens 100 Zeichen lang sein.",
  selectCountry: "Wählen Sie ein Land aus der Liste.",
  cityTooLong: "Die Stadt darf höchstens 100 Zeichen lang sein.",
  employerLength: "Der Arbeitgeber muss 2 bis 100 Zeichen lang sein.",
  experienceFormat: (max: number) => `Geben Sie Ihre Berufserfahrung als ganze Zahl von Jahren von 0 bis ${max} ein.`,
  selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
  selectIndustry: "Wählen Sie eine Branche aus der Liste.",
  selectEmploymentType: "Wählen Sie eine Beschäftigungsart aus der Liste.",
  salaryFormat: "Geben Sie einen Betrag über 0 und bis 9999999.99 ein, zum Beispiel 2800 oder 2800.50.",
  selectCurrency: "Wählen Sie eine Währung aus der Liste.",
  selectPayPeriod: "Wählen Sie einen Abrechnungszeitraum aus der Liste.",
  selectRecruitment: "Wählen Sie lokale oder internationale Rekrutierung.",
  currencyForSalary: "Wählen Sie eine Währung für das Mindestgehalt.",
  periodForSalary: "Wählen Sie einen Abrechnungszeitraum für das Mindestgehalt.",
  invalidCursor: "Der Seitenlink ist ungültig, daher wird die erste Seite angezeigt.",
} satisfies Translation<typeof en>;
