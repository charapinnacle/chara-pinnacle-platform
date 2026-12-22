import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-labels";

export default {
  partnerStatus: {
    submitted: "Odeslaná",
    updated: "Změněná",
    withdrawn: "Stažená",
    shortlisted: "V užším výběru",
    selected: "Vybraná",
    declined: "Odmítnutá",
  },
  employerStatus: {
    submitted: "Přijatá",
    updated: "Přijatá",
    withdrawn: "Stažená",
    shortlisted: "V užším výběru",
    selected: "Vybraná",
    declined: "Odmítnutá",
  },
  updatedBadge: "Aktualizovaná",
  feeModels: {
    fee_per_hire: "Poplatek za přijatého pracovníka",
    percent_first_year_salary: "Procento z platu za první rok",
    hourly_rate: "Hodinová sazba",
    monthly_rate: "Měsíční sazba",
    on_request: "Dohodou",
  },
  feeModelDescriptions: {
    fee_per_hire: "Pevná částka za každého přijatého pracovníka.",
    percent_first_year_salary: "Podíl z platu každého pracovníka za první rok.",
    hourly_rate: "Částka za odpracovanou hodinu, pro agenturní zaměstnávání.",
    monthly_rate: "Částka za odpracovaný měsíc, pro agenturní zaměstnávání.",
    on_request: "Poplatek se zaměstnavatelem dohodnete později.",
  },
  percentOfSalary: (percent: string) => `${percent} z platu za první rok`,
  perHour: (money: string) => `${money} za hodinu`,
  perMonth: (money: string) => `${money} za měsíc`,
  perHire: (money: string) => `${money} za přijatého pracovníka`,
  feeInclusions: {
    trade_test: "Odborná zkouška",
    medical_check: "Lékařská prohlídka",
    visa_and_permit_fees: "Poplatky za víza a povolení",
    flights: "Letenky",
    first_month_accommodation: "Ubytování na první měsíc",
    pre_departure_training: "Školení před odjezdem",
    insurance: "Pojištění",
  },
  listSeparator: ", ",
  notAParty: `${BRAND_NAME} není stranou žádné dohody ani platby mezi vámi a zaměstnavatelem.`,
  notAPartyEmployer: `${BRAND_NAME} není stranou žádné dohody ani platby mezi vámi a partnerem.`,
  shown: (count: number) => `Zobrazené nabídky: ${formatCount(count, "cs")}`,
  shownMore: (count: number) => `Zobrazené nabídky: ${formatCount(count, "cs")}, další na následující stránce`,
  fields: {
    capacity: "Nabízení pracovníci",
    available_from: "K dispozici od",
    timeline_note: "Harmonogram",
    experience_note: "Relevantní zkušenosti",
    fee_model: "Model poplatku",
    fee_amount: "Výše poplatku",
    fee_currency: "Měna poplatku",
    notes: "Poznámky",
  },
  fee: "Poplatek",
  notGiven: "Neuvedeno",
  notStated: "Neuvedeno",
  terms: {
    feeIncludes: "Poplatek zahrnuje",
    guarantee: "Záruka",
    noGuarantee: "Bez záruky",
    freeReplacement: (days: number) =>
      `Bezplatná náhrada do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}`,
    assignment: "Délka přidělení",
    weeks: (weeks: number) => `${formatCount(weeks, "cs")} ${plural("cs", weeks, { one: "týden", few: "týdny", many: "týdne", other: "týdnů" })}`,
    leadTime: "Dodací lhůta",
    weeksToArrival: (weeks: number) =>
      `${formatCount(weeks, "cs")} ${plural("cs", weeks, { one: "týden", few: "týdny", many: "týdne", other: "týdnů" })} od výběru do příjezdu`,
    language: "Jazyk",
    languageAtLeast: (language: string, level: string) => `${language}, alespoň ${level}`,
    experienceAtLeast: "Praxe, alespoň",
    certificates: "Certifikáty a testy",
  },
  documentsLimitOne: "Můžete přiložit jeden dokument",
  documentsLimit: (spelled: string, count: number) =>
    `Můžete přiložit až ${spelled} ${plural("cs", count, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
} satisfies Translation<typeof en>;
