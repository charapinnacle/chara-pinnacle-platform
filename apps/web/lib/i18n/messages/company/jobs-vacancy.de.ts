import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-vacancy";

export default {
  occupation: "Beruf",
  industry: "Branche",
  location: "Ort",
  employmentType: "Beschäftigungsart",
  experience: "Berufserfahrung",
  salary: "Gehalt",
  notStated: "Nicht angegeben",
  accommodation: "Unterkunft",
  visaSupport: "Visa-Unterstützung",
  recruitment: "Gewünschte Bewerber",
  published: "Veröffentlicht",
  yes: "Ja",
  no: "Nein",
  description: "Beschreibung",
  basedIn: (country: string) => `Sitz: ${country}`,
  industryOf: (industry: string) => `Branche: ${industry}`,
  previewNote: "Jetzt bewerben und Stelle speichern funktionieren, sobald die Stelle veröffentlicht ist.",
  appliedOn: (date: string, stage: string) => `Beworben am ${date}, Phase: ${stage}`,
  viewApplication: "Ihre Bewerbung ansehen",
  withdrew: "Sie haben Ihre Bewerbung zurückgezogen",
  applyAgain: "Erneut bewerben",
  onlyCandidates: "Nur Bewerber können sich auf Stellen bewerben oder sie speichern.",
  visitorNote: "Sie melden sich als Bewerber an, um sich zu bewerben oder die Stelle zu speichern, und kehren dann zu dieser Stelle zurück.",
} satisfies Translation<typeof en>;
