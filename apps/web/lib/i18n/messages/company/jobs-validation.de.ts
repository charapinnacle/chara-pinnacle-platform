import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-validation";

export default {
  titleRequired: "Geben Sie den Titel ein.",
  titleTooShort: "Der Titel muss mindestens 5 Zeichen lang sein.",
  titleTooLong: "Der Titel darf höchstens 120 Zeichen lang sein.",
  noControlCharacters: "Entfernen Sie die Sonderzeichen.",
  descriptionRequired: "Geben Sie die Beschreibung ein.",
  descriptionTooShort: "Die Beschreibung muss mindestens 50 Zeichen lang sein.",
  descriptionTooLong: "Die Beschreibung darf höchstens 10.000 Zeichen lang sein.",
  selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
  selectIndustry: "Wählen Sie eine Branche aus der Liste.",
  selectCountry: "Wählen Sie ein Land aus der Liste.",
  cityRequired: "Geben Sie die Stadt ein.",
  cityTooLong: "Die Stadt darf höchstens 100 Zeichen lang sein.",
  selectEmploymentType: "Wählen Sie eine Beschäftigungsart.",
  selectCurrency: "Wählen Sie eine Währung aus der Liste.",
  selectPayPeriod: "Wählen Sie einen Gehaltszeitraum.",
  selectRecruitmentPreference: "Wählen Sie die gewünschten Bewerber.",
  requiredExperienceFormat: (max: number) =>
    `Geben Sie eine ganze Zahl von Jahren zwischen 0 und ${max} ein oder lassen Sie das Feld leer.`,
  amountFormat: "Geben Sie einen Betrag von 0 oder mehr ein, zum Beispiel 2800 oder 2800.50.",
  amountDecimals: (label: string) => `${label}: höchstens 2 Stellen nach dem Punkt.`,
  amountTooLarge: (label: string) => `${label}: höchstens 9999999.99.`,
  minimumSalary: "Mindestgehalt",
  maximumSalary: "Höchstgehalt",
  salaryOrder: "Das Mindestgehalt darf nicht höher sein als das Höchstgehalt.",
  currencyWithSalary: "Wählen Sie eine Währung, wenn Sie ein Gehalt angeben.",
  payPeriodWithSalary: "Wählen Sie einen Gehaltszeitraum, wenn Sie ein Gehalt angeben.",
} satisfies Translation<typeof en>;
