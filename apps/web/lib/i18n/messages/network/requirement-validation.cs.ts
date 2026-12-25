import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-validation";

export default {
  wholeNumber: (min: number, max: number) => `Zadejte celé číslo od ${formatCount(min, "cs")} do ${formatCount(max, "cs")}.`,
  titleTooLong: (max: number) =>
    `Název může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  cityTooLong: (max: number) =>
    `Město nebo region může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  skillsTooLong: (max: number) =>
    `Dovednosti mohou mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  selectOccupation: "Vyberte profesi ze seznamu.",
  enterQuantity: "Zadejte, kolik pracovníků této profese potřebujete.",
  selectCountry: "Vyberte zemi ze seznamu.",
  enterWorkers: "Zadejte počet pracovníků.",
  enterCity: "Zadejte město nebo region.",
  selectIndustry: "Vyberte odvětví ze seznamu.",
  destinationsMax: (max: number) =>
    `Přidejte nejvýše ${max} ${plural("cs", max, { one: "další cílovou zemi", few: "další cílové země", other: "dalších cílových zemí" })}.`,
  occupationsMin: "Přidejte alespoň jednu profesi.",
  occupationsMax: (max: number) => `Přidejte nejvýše ${max} ${plural("cs", max, { one: "profesi", few: "profese", other: "profesí" })}.`,
  enterStartDate: "Zadejte datum nástupu.",
  validDate: "Vyberte platné datum.",
  startInPast: "Datum nástupu nemůže být v minulosti.",
  startTooLate: "Vyberte datum nástupu v příštích 3 letech.",
  selectEmploymentType: "Vyberte typ pracovního poměru.",
  selectCurrency: "Vyberte měnu ze seznamu.",
  selectPayPeriod: "Vyberte období výplaty.",
  selectRecruitmentPreference: "Vyberte preferenci náboru.",
  choosePartnerNeed: "Vyberte, zda potřebujete partnery pro pracovní sílu.",
  duplicateDestination: "Tato země už je cílovou zemí.",
  duplicateOccupation: "Tato profese už je uvedena.",
  quantitiesSum: (total: number) => `Součet počtů musí být ${formatCount(total, "cs")}.`,
  prohibitedCriterion: "Požadavky nesmějí vyžadovat pohlaví, věk, státní příslušnost ani jiné osobní vlastnosti.",
} satisfies Translation<typeof en>;
