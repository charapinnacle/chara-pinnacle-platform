import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-labels";

export default {
  partnerStatus: {
    submitted: "Wysłana",
    updated: "Zmieniona",
    withdrawn: "Wycofana",
    shortlisted: "Na krótkiej liście",
    selected: "Wybrana",
    declined: "Odrzucona",
  },
  employerStatus: {
    submitted: "Otrzymana",
    updated: "Otrzymana",
    withdrawn: "Wycofana",
    shortlisted: "Na krótkiej liście",
    selected: "Wybrana",
    declined: "Odrzucona",
  },
  updatedBadge: "Zaktualizowana",
  feeModels: {
    fee_per_hire: "Opłata za zatrudnioną osobę",
    percent_first_year_salary: "Procent wynagrodzenia za pierwszy rok",
    hourly_rate: "Stawka godzinowa",
    monthly_rate: "Stawka miesięczna",
    on_request: "Do uzgodnienia",
  },
  feeModelDescriptions: {
    fee_per_hire: "Stała kwota za każdego zatrudnionego pracownika.",
    percent_first_year_salary: "Część wynagrodzenia każdego pracownika za pierwszy rok.",
    hourly_rate: "Kwota za przepracowaną godzinę, przy pracy tymczasowej.",
    monthly_rate: "Kwota za przepracowany miesiąc, przy pracy tymczasowej.",
    on_request: "Opłatę uzgadniasz z pracodawcą później.",
  },
  percentOfSalary: (percent: string) => `${percent} wynagrodzenia za pierwszy rok`,
  perHour: (money: string) => `${money} za godzinę`,
  perMonth: (money: string) => `${money} za miesiąc`,
  perHire: (money: string) => `${money} za zatrudnioną osobę`,
  feeInclusions: {
    trade_test: "Test zawodowy",
    medical_check: "Badania lekarskie",
    visa_and_permit_fees: "Opłaty wizowe i za zezwolenia",
    flights: "Przeloty",
    first_month_accommodation: "Zakwaterowanie na pierwszy miesiąc",
    pre_departure_training: "Szkolenie przed wyjazdem",
    insurance: "Ubezpieczenie",
  },
  listSeparator: ", ",
  notAParty: `${BRAND_NAME} nie jest stroną żadnej umowy ani płatności między tobą a pracodawcą.`,
  notAPartyEmployer: `${BRAND_NAME} nie jest stroną żadnej umowy ani płatności między tobą a partnerem.`,
  shown: (count: number) => `Wyświetlone odpowiedzi: ${formatCount(count, "pl")}`,
  shownMore: (count: number) => `Wyświetlone odpowiedzi: ${formatCount(count, "pl")}, więcej na następnej stronie`,
  fields: {
    capacity: "Oferowani pracownicy",
    available_from: "Dostępni od",
    timeline_note: "Harmonogram",
    experience_note: "Odpowiednie doświadczenie",
    fee_model: "Model opłaty",
    fee_amount: "Kwota opłaty",
    fee_currency: "Waluta opłaty",
    notes: "Uwagi",
  },
  fee: "Opłata",
  notGiven: "Nie podano",
  notStated: "Nie określono",
  terms: {
    feeIncludes: "Opłata obejmuje",
    guarantee: "Gwarancja",
    noGuarantee: "Bez gwarancji",
    freeReplacement: (days: number) =>
      `Bezpłatna wymiana w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}`,
    assignment: "Czas trwania przydziału",
    weeks: (weeks: number) =>
      `${formatCount(weeks, "pl")} ${plural("pl", weeks, { one: "tydzień", few: "tygodnie", many: "tygodni", other: "tygodnia" })}`,
    leadTime: "Czas realizacji",
    weeksToArrival: (weeks: number) =>
      `${formatCount(weeks, "pl")} ${plural("pl", weeks, { one: "tydzień", few: "tygodnie", many: "tygodni", other: "tygodnia" })} od wyboru do przyjazdu`,
    language: "Język",
    languageAtLeast: (language: string, level: string) => `${language}, co najmniej ${level}`,
    experienceAtLeast: "Doświadczenie, co najmniej",
    certificates: "Certyfikaty i testy",
  },
  documentsLimitOne: "Możesz dołączyć jeden dokument",
  documentsLimit: (spelled: string, count: number) =>
    `Możesz dołączyć maksymalnie ${spelled} ${plural("pl", count, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
} satisfies Translation<typeof en>;
