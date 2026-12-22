import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-labels";

export default {
  partnerStatus: {
    submitted: "Gesendet",
    updated: "Geändert",
    withdrawn: "Zurückgezogen",
    shortlisted: "In der engeren Auswahl",
    selected: "Ausgewählt",
    declined: "Abgelehnt",
  },
  employerStatus: {
    submitted: "Eingegangen",
    updated: "Eingegangen",
    withdrawn: "Zurückgezogen",
    shortlisted: "In der engeren Auswahl",
    selected: "Ausgewählt",
    declined: "Abgelehnt",
  },
  updatedBadge: "Aktualisiert",
  feeModels: {
    fee_per_hire: "Gebühr pro Einstellung",
    percent_first_year_salary: "Prozentsatz des ersten Jahresgehalts",
    hourly_rate: "Stundensatz",
    monthly_rate: "Monatssatz",
    on_request: "Auf Anfrage",
  },
  feeModelDescriptions: {
    fee_per_hire: "Ein fester Betrag für jede eingestellte Arbeitskraft.",
    percent_first_year_salary: "Ein Anteil am Gehalt jeder Arbeitskraft im ersten Jahr.",
    hourly_rate: "Ein Betrag pro geleisteter Stunde, für Zeitarbeit.",
    monthly_rate: "Ein Betrag pro geleistetem Monat, für Zeitarbeit.",
    on_request: "Sie vereinbaren die Gebühr später mit dem Arbeitgeber.",
  },
  percentOfSalary: (percent: string) => `${percent} des ersten Jahresgehalts`,
  perHour: (money: string) => `${money} pro Stunde`,
  perMonth: (money: string) => `${money} pro Monat`,
  perHire: (money: string) => `${money} pro Einstellung`,
  feeInclusions: {
    trade_test: "Fachprüfung",
    medical_check: "Ärztliche Untersuchung",
    visa_and_permit_fees: "Visa- und Genehmigungsgebühren",
    flights: "Flüge",
    first_month_accommodation: "Unterkunft im ersten Monat",
    pre_departure_training: "Schulung vor der Ausreise",
    insurance: "Versicherung",
  },
  listSeparator: ", ",
  notAParty: `${BRAND_NAME} ist an keiner Vereinbarung und keiner Zahlung zwischen Ihnen und dem Arbeitgeber beteiligt.`,
  notAPartyEmployer: `${BRAND_NAME} ist an keiner Vereinbarung und keiner Zahlung zwischen Ihnen und dem Partner beteiligt.`,
  shown: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })} angezeigt`,
  shownMore: (count: number) =>
    `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })} angezeigt, weitere auf der nächsten Seite`,
  fields: {
    capacity: "Angebotene Arbeitskräfte",
    available_from: "Verfügbar ab",
    timeline_note: "Zeitplan",
    experience_note: "Einschlägige Erfahrung",
    fee_model: "Gebührenmodell",
    fee_amount: "Gebührenbetrag",
    fee_currency: "Gebührenwährung",
    notes: "Anmerkungen",
  },
  fee: "Gebühr",
  notGiven: "Nicht angegeben",
  notStated: "Keine Angabe",
  terms: {
    feeIncludes: "Die Gebühr umfasst",
    guarantee: "Garantie",
    noGuarantee: "Keine Garantie",
    freeReplacement: (days: number) =>
      `Kostenloser Ersatz innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })}`,
    assignment: "Einsatzdauer",
    weeks: (weeks: number) => `${formatCount(weeks, "de")} ${plural("de", weeks, { one: "Woche", other: "Wochen" })}`,
    leadTime: "Vorlaufzeit",
    weeksToArrival: (weeks: number) =>
      `${formatCount(weeks, "de")} ${plural("de", weeks, { one: "Woche", other: "Wochen" })} von der Auswahl bis zur Ankunft`,
    language: "Sprache",
    languageAtLeast: (language: string, level: string) => `${language}, mindestens ${level}`,
    experienceAtLeast: "Erfahrung, mindestens",
    certificates: "Zertifikate und Tests",
  },
  documentsLimitOne: "Sie können ein Dokument anhängen",
  documentsLimit: (spelled: string, count: number) =>
    `Sie können bis zu ${spelled} ${plural("de", count, { one: "Dokument", other: "Dokumente" })} anhängen`,
} satisfies Translation<typeof en>;
