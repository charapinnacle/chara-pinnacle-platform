import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-card";

export default {
  experience: "Erfahrung",
  availability: "Verfügbarkeit",
  livesIn: "Wohnsitzland",
  languages: "Sprachen",
  skills: "Fähigkeiten",
  preferredCountries: "Bevorzugte Länder",
  mayWorkIn: "Arbeitserlaubnis für",
  preferredIndustries: "Bevorzugte Branchen",
  preferredEmploymentTypes: "Bevorzugte Beschäftigungsarten",
  training: "Weiterbildung",
  employmentHistory: "Beruflicher Werdegang",
  noneAdded: "Nichts angegeben",
  occupationNotSet: "Kein Beruf angegeben",
  availableNow: "Sofort verfügbar",
  availableFrom: (date: string) => `Verfügbar ab ${date}`,
  notAvailable: "Derzeit nicht verfügbar",
  noExperience: "Noch keine Berufserfahrung",
  yearsOfExperience: (years: number) => plural("de", years, { one: `${years} Jahr Berufserfahrung`, other: `${years} Jahre Berufserfahrung` }),
  since: (month: string) => `seit ${month}`,
  period: (from: string, to: string) => `${from} bis ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role}, ${country}, ${period}`,
  shows: [
    "Ihre Überschrift, Ihr Beruf, Ihre Fähigkeiten und Ihre Jahre an Berufserfahrung",
    "Ihre Sprachen und Ihre Verfügbarkeit",
    "Das Land, in dem Sie leben, Ihre bevorzugten Länder und die Länder, in denen Sie arbeiten dürfen",
    "Weiterbildung, beruflicher Werdegang und bevorzugte Branchen, nur wenn Sie sie einschalten",
  ],
  neverShows: [
    "Ihr Name oder Foto",
    "Ihre E-Mail-Adresse, Telefonnummer oder andere Kontaktdaten",
    "Ihre Dokumente, etwa Ihr Lebenslauf",
    "Die Namen Ihrer früheren Arbeitgeber",
  ],
} satisfies Translation<typeof en>;
