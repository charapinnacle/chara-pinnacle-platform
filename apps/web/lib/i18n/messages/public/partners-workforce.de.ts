import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-workforce";

export default {
  failureTitle: "Die verfügbaren Arbeitskräfte konnten nicht durchsucht werden",
  heading: "Verfügbare Arbeitskräfte",
  intro:
    "Wer Ihre Arbeitskräfte rechtzeitig stellen kann. Es zählen nur kürzlich bestätigte Angaben; die monatliche Kapazität zählt anteilig. Zuerst kommen Partner, die alle Arbeitskräfte sofort verfügbar haben, dann die zuletzt bestätigten.",
  formLabel: "Verfügbare Arbeitskräfte suchen",
  occupation: "Beruf",
  chooseOccupation: "Beruf auswählen",
  noMatchingOccupation: "Kein passender Beruf",
  destination: "Zielland",
  chooseCountry: "Land auswählen",
  noMatchingCountry: "Kein passendes Land",
  workersNeeded: "Benötigte Arbeitskräfte",
  withinDays: "Innerhalb von (Tagen)",
  searching: "Suche läuft...",
  search: "Verfügbare Arbeitskräfte suchen",
  notInPlan: "Die Suche nach verfügbaren Arbeitskräften erfordert einen kostenpflichtigen Arbeitgebertarif.",
  rateLimited: "Zu viele Suchanfragen. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  noPartner: (days: number) =>
    `Kein Partner kann dies innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} stellen`,
  tryLonger: "Versuchen Sie einen längeren Zeitraum oder weniger Arbeitskräfte.",
  canSupply: (count: number) => `${count} ${plural("de", count, { one: "Partner kann", other: "Partner können" })} dies stellen`,
  canSupplyMore: (count: number) => `${count} ${plural("de", count, { one: "Partner kann", other: "Partner können" })} dies stellen, weitere auf Anfrage`,
  listLabel: "Partner mit verfügbaren Arbeitskräften",
  showMore: "Weitere Partner anzeigen",
  supplierLine: (now: string, supply: string) => `${now} sofort verfügbar, ${supply} im Zeitraum`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: ${available} verfügbar, ${monthly} pro Monat, ab ${date}.`,
  listingNow: (country: string, available: string, monthly: string) => `${country}: ${available} verfügbar, ${monthly} pro Monat, sofort verfügbar.`,
  errors: {
    occupation: "Wählen Sie einen Beruf aus der Liste.",
    destination: "Wählen Sie ein Zielland aus der Liste.",
    workers: "Geben Sie eine Anzahl von Arbeitskräften zwischen 1 und 100.000 ein.",
    withinDays: "Geben Sie eine Anzahl von Tagen zwischen 1 und 365 ein.",
  },
} satisfies Translation<typeof en>;
