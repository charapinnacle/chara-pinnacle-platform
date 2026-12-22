import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability";

export default {
  saveFailed: "Der Eintrag konnte nicht gespeichert werden",
  addListing: "Eintrag hinzufügen",
  listingsOfLimit: (count: number, limit: number) =>
    `${formatCount(count, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Eintrag", other: "Einträgen" })}.`,
  emptyTitle: "Noch keine Verfügbarkeit eingetragen",
  emptyMember: "Die Arbeitskräfte, die Ihr Unternehmen bereitstellen kann, trägt der Inhaber oder ein Administrator ein.",
  emptyNoProfile:
    "Ein Eintrag nennt einen der Berufe, die Sie anbieten, und eines der Länder, aus denen Sie Arbeitskräfte gewinnen. Fügen Sie diese zuerst oben hinzu.",
  listLabel: "Verfügbarkeitseinträge",
  heading: (occupation: string, country: string) => `${occupation}, ${country}`,
  listingName: (occupation: string, country: string) => `${occupation}, ${country}`,
  edit: "Bearbeiten",
  delete: "Löschen",
  theListingFor: (name: string) => `: Eintrag ${name}`,
  editTitle: "Eintrag bearbeiten",
  deleteTitle: (name: string) => `Eintrag (${name}) löschen?`,
  listingSaved: "Eintrag gespeichert",
  occupation: "Beruf",
  chooseOccupation: "Beruf wählen",
  noMatchingOccupation: "Kein passender Beruf",
  sourceCountry: "Herkunftsland",
  chooseCountry: "Land wählen",
  noMatchingCountry: "Kein passendes Land",
  forExample: (value: string) => `Zum Beispiel ${value}`,
  availableFrom: "Verfügbar ab",
  availableFromHint: "Ein früheres Datum wird als heute gespeichert.",
  skillsLegend: "Qualifikationen der Arbeitskräfte",
  optional: "(optional)",
  language: "Sprache",
  chooseLanguage: "Sprache wählen",
  noMatchingLanguage: "Keine passende Sprache",
  levelAtLeast: "Mindestniveau",
  chooseLevel: "Niveau wählen",
  experienceAtLeast: "Mindesterfahrung (Jahre)",
  certificates: "Zertifikate und Tests",
  certificatesHint: (max: number) =>
    `Zum Beispiel „Schweißer nach ISO 9606-1, 3G und 6G, praktisch geprüft“. Bis zu ${formatCount(max, "de")} Zeichen.`,
  cancel: "Abbrechen",
  saving: "Wird gespeichert...",
  saveListing: "Eintrag speichern",
  deleteFailed: "Der Eintrag konnte nicht gelöscht werden",
  deleteBody: "Der Eintrag wird entfernt. Dies kann nicht rückgängig gemacht werden.",
  listingDeleted: "Eintrag gelöscht",
  deleteListing: "Eintrag löschen",
  partnerTypes: {
    recruitment_company: {
      available: "Vorstellbereite Kandidaten",
      monthly: "Rekrutierte Kandidaten pro Monat",
      intro: "Wie viele geprüfte Kandidaten Sie jetzt vorstellen und jeden Monat rekrutieren können, für einen Beruf und ein Herkunftsland.",
      line: (available: number, monthly: number, date: string) =>
        `${formatCount(available, "de")} ${plural("de", available, { one: "Kandidat", other: "Kandidaten" })} bereit, ${formatCount(monthly, "de")} pro Monat, ab ${date}`,
      empty: "Geben Sie an, wie viele Kandidaten Sie jetzt vorstellen und jeden Monat rekrutieren können, je Beruf und Herkunftsland.",
    },
    staffing_company: {
      available: "Sofort verfügbare Arbeitskräfte",
      monthly: "Weitere Arbeitskräfte pro Monat",
      intro: "Wie viele bei Ihnen angestellte Arbeitskräfte Sie jetzt und jeden Monat überlassen können, für einen Beruf und ein Herkunftsland.",
      line: (available: number, monthly: number, date: string) =>
        `${formatCount(available, "de")} verfügbar, ${formatCount(monthly, "de")} pro Monat, ab ${date}`,
      empty: "Geben Sie an, wie viele Arbeitskräfte Sie jetzt und jeden Monat überlassen können, je Beruf und Herkunftsland.",
    },
  },
  errors: {
    chooseOccupation: "Wählen Sie einen Beruf.",
    occupationNotOffered: "Wählen Sie einen der Berufe, die Sie anbieten.",
    chooseSourceCountry: "Wählen Sie ein Herkunftsland.",
    countryNotSourced: "Wählen Sie eines der Länder, aus denen Sie Arbeitskräfte gewinnen.",
    enterAvailable: "Geben Sie ein, wie viele Arbeitskräfte jetzt verfügbar sind.",
    enterMonthly: "Geben Sie ein, wie viele Arbeitskräfte Sie jeden Monat bereitstellen können.",
    enterAvailableFrom: "Geben Sie das Datum ein, ab dem die Arbeitskräfte verfügbar sind.",
    wholeNumber: (min: number, max: number) => `Geben Sie eine ganze Zahl von ${formatCount(min, "de")} bis ${formatCount(max, "de")} ein.`,
    validDate: "Wählen Sie ein gültiges Datum.",
    dateWithinDays: (days: number) =>
      `Wählen Sie ein Datum höchstens ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tage" })} im Voraus.`,
  },
} satisfies Translation<typeof en>;
