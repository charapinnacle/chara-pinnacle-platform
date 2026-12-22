import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-validation";

export default {
  wholeNumber: (min: number, max: number) => `Wpisz liczbę całkowitą od ${formatCount(min, "pl")} do ${formatCount(max, "pl")}.`,
  titleTooLong: (max: number) =>
    `Tytuł może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  cityTooLong: (max: number) =>
    `Nazwa miasta lub regionu może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  skillsTooLong: (max: number) =>
    `Opis umiejętności może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  selectOccupation: "Wybierz zawód z listy.",
  enterQuantity: "Wpisz, ilu pracowników tego zawodu potrzebujesz.",
  selectCountry: "Wybierz kraj z listy.",
  enterWorkers: "Wpisz liczbę pracowników.",
  enterCity: "Wpisz miasto lub region.",
  selectIndustry: "Wybierz branżę z listy.",
  destinationsMax: (max: number) =>
    `Dodaj najwyżej ${max} ${plural("pl", max, { one: "dodatkowy kraj docelowy", few: "dodatkowe kraje docelowe", other: "dodatkowych krajów docelowych" })}.`,
  occupationsMin: "Dodaj co najmniej jeden zawód.",
  occupationsMax: (max: number) => `Dodaj najwyżej ${max} ${plural("pl", max, { one: "zawód", few: "zawody", other: "zawodów" })}.`,
  enterStartDate: "Wpisz datę rozpoczęcia.",
  validDate: "Wybierz prawidłową datę.",
  startInPast: "Data rozpoczęcia nie może być w przeszłości.",
  startTooLate: "Wybierz datę rozpoczęcia w ciągu najbliższych 3 lat.",
  selectEmploymentType: "Wybierz rodzaj zatrudnienia.",
  selectCurrency: "Wybierz walutę z listy.",
  selectPayPeriod: "Wybierz okres wynagrodzenia.",
  selectRecruitmentPreference: "Wybierz preferencję rekrutacji.",
  choosePartnerNeed: "Wybierz, czy potrzebujesz partnerów kadrowych.",
  duplicateDestination: "Ten kraj jest już krajem docelowym.",
  duplicateOccupation: "Ten zawód jest już na liście.",
  quantitiesSum: (total: number) => `Suma liczb musi wynosić ${formatCount(total, "pl")}.`,
  prohibitedCriterion: "Zapotrzebowania nie mogą dotyczyć płci, wieku, narodowości ani innych cech osobistych.",
} satisfies Translation<typeof en>;
