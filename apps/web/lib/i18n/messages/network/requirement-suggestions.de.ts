import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-suggestions";

export default {
  criteria: {
    industry: { met: "Ist in Ihrer Branche tätig", notMet: "Nennt Ihre Branche nicht" },
    recruitment_type: {
      met: "Bietet die Art der Vermittlung, die Sie brauchen",
      notMet: "Bietet nicht die Art der Vermittlung, die Sie brauchen",
    },
    capacity: {
      met: "Aktuelle Einträge decken die benötigte Zahl an Arbeitskräften für jeden Beruf ab",
      notMet: "Aktuelle Einträge decken die benötigte Zahl an Arbeitskräften nicht für jeden Beruf ab",
    },
    available_before_start: {
      met: "Bis zu Ihrem Startdatum sind für jeden Beruf genug Arbeitskräfte verfügbar",
      notMet: "Bis zu Ihrem Startdatum sind nicht für jeden Beruf genug Arbeitskräfte verfügbar",
    },
  },
  noSuggestions: {
    none: (countries: string) => `Noch keine gelisteten Partner für diese Berufe. Zielländer: ${countries}`,
    recruitment: (countries: string) => `Noch keine gelisteten Vermittlungspartner für diese Berufe. Zielländer: ${countries}`,
    staffing: (countries: string) => `Noch keine gelisteten Zeitarbeitspartner für diese Berufe. Zielländer: ${countries}`,
    both: (countries: string) => `Noch keine gelisteten Vermittlungs- oder Zeitarbeitspartner für diese Berufe. Zielländer: ${countries}`,
  },
  serves: (countries: string) => `Bediente Länder: ${countries}`,
  recruits: (occupations: string) => `Vermittelt für die Berufe: ${occupations}`,
  supplies: (occupations: string) => `Stellt Arbeitskräfte für die Berufe: ${occupations}`,
  availableFrom: (available: string, date: string) => `Verfügbar: ${available} ab ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} ab ${date}`,
  noListing: (occupations: string) => `kein Eintrag: ${occupations}`,
  separator: ". ",
  coverageSeparator: "; ",
  kinds: {
    staffing: "Zeitarbeitsunternehmen",
    recruitmentAlsoStaffing: "Personalvermittlung, bietet auch Zeitarbeit an",
    recruitment: "Personalvermittlung",
  },
  count: (count: number) => `Vorgeschlagene Partner: ${formatCount(count, "de")}.`,
  countMore: (count: number) =>
    `Vorgeschlagene Partner: ${formatCount(count, "de")}. Es passen weitere Partner; suchen Sie die übrigen in den Verzeichnissen.`,
  planDisclosure:
    "Niemand kann für eine höhere Position bezahlen. Verfügbarkeitseinträge, die die Kriterien Kapazität und Startdatum nutzen, können nur im Rahmen des Kontingents im Tarif des Partners hinzugefügt werden.",
  criteriaMet: "Erfüllte Kriterien",
  criteriaNotMet: "Nicht erfüllte Kriterien",
  criteriaMetBy: (name: string) => `Von ${name} erfüllte Kriterien`,
  criteriaNotMetBy: (name: string) => `Von ${name} nicht erfüllte Kriterien`,
  availabilityConfirmed: (date: string) => `Verfügbarkeit bestätigt am <time>${date}</time>`,
  emptyDescription: "Suchen Sie Partner in den Verzeichnissen oder schauen Sie später wieder vorbei.",
  recruitmentPartners: "Vermittlungspartner",
  staffingPartners: "Zeitarbeitspartner",
  suggestedPartners: "Vorgeschlagene Partner",
} satisfies Translation<typeof en>;
