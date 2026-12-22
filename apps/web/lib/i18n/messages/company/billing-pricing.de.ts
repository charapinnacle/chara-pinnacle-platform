import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-pricing";

export default {
  from: (price: string) => `Ab ${price}`,
  thenPrice: (price: string, per: string) => `Danach ${price} ${per} zzgl. MwSt.`,
  limits: {
    activeJobs: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "aktive Stelle", other: "aktive Stellen" })}`,
    members: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Teammitglied", other: "Teammitglieder" })}`,
    activeRequirements: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "aktiver Personalbedarf", other: "aktive Personalbedarfe" })}`,
    partnerInvitations: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Partnereinladung", other: "Partnereinladungen" })} pro Bedarf`,
    markets: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "bedientes Land", other: "bediente Länder" })}`,
    unlimitedMarkets: "Unbegrenzt viele bediente Länder",
    occupations: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Beruf", other: "Berufe" })}`,
    unlimitedOccupations: "Unbegrenzt viele Berufe",
    workforceListings: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskräfteangebot", other: "Arbeitskräfteangebote" })}`,
    unlimitedWorkforceListings: "Unbegrenzt viele Arbeitskräfteangebote",
    jobOrderResponses: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })} auf Personalaufträge pro Monat`,
    unlimitedJobOrderResponses: "Unbegrenzt viele Angebote auf Personalaufträge pro Monat",
    workforceRequestResponses: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })} auf Personalanfragen pro Monat`,
    unlimitedWorkforceRequestResponses: "Unbegrenzt viele Angebote auf Personalanfragen pro Monat",
    candidateSubmissions: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Kandidatenvorschlag", other: "Kandidatenvorschläge" })} pro Monat`,
    unlimitedCandidateSubmissions: "Unbegrenzt viele Kandidatenvorschläge pro Monat",
  },
  features: {
    shortlisting: "Vorauswahl von Bewerbern",
    csv_export: "CSV-Export der Bewerberliste",
    advanced_partner_search: "Erweiterte Filter für die Partnersuche",
    available_workforce_search: "Suche nach verfügbaren Arbeitskräften",
    chara_match: "CHARA Match",
    job_order_access: "Zugang zu Personalaufträgen",
    employer_discovery: "Arbeitgeber nach Zielland und Branche finden",
    advanced_employer_discovery: "Arbeitgeber nach Beruf und Größe finden, mit gespeicherten Suchen",
  },
  contactSales: (plan: string) => `Vertrieb zu ${plan} kontaktieren`,
  signUpFor: (plan: string) => `Für ${plan} registrieren`,
  choose: (plan: string) => `${plan} wählen`,
  plansForCompanies: "Die Tarife sind für Unternehmen. Arbeitskräfte zahlen nie.",
  plansForEmployers: "Die Tarife sind für Arbeitgeber. Arbeitskräfte zahlen nie.",
  ownerManages: "Der Inhaber oder ein Administrator Ihrer Organisation verwaltet den Tarif.",
  finishSetup: "Schließen Sie die Einrichtung Ihres Kontos ab, um einen Tarif zu wählen.",
  continueSetup: "Einrichtung fortsetzen",
} satisfies Translation<typeof en>;
