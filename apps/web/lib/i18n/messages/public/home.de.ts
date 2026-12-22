import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./home";

const B = BRAND_NAME;

export default {
  heading: "Das globale Arbeitskräftenetzwerk",
  lead: "Vernetzen Sie sich mit den Menschen und Unternehmen, die Ihre Belegschaft aufbauen können.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "Ein Berufsprofil. Viele Möglichkeiten.",
    factsLabel: "Was Ihnen Ihr CHARA Passport bietet",
    facts: [
      {
        title: "Ein Profil für jede Bewerbung",
        text: "Beschreiben Sie Ihre Arbeit einmal und bewerben Sie sich dann auf jede offene Stelle, ohne alles neu einzugeben.",
      },
      {
        title: "Sie entscheiden, wer Ihre Dokumente sieht",
        text: "Dokumente sind standardmäßig privat und werden nur mit dem Arbeitgeber geteilt, bei dem Sie sich bewerben.",
      },
      { title: "Sie sehen, wer sie geöffnet hat", text: "Ihr Zugriffsprotokoll zeigt, welche Organisation welches Dokument wann geöffnet hat." },
      { title: "Arbeitskräfte zahlen nie", text: "Profil anlegen, suchen und bewerben ist kostenlos." },
    ],
  },
  statistics: {
    heading: "Globales Arbeitskräftenetzwerk",
    workers: "Arbeitskräfte",
    employers: "Arbeitgeber",
    activeJobs: "Aktive Stellen",
    countries: "Länder",
  },
  closing: {
    title: "Ihre Belegschaft. Ihr Netzwerk. Eine Plattform.",
    join: `${B} beitreten`,
    startHiring: "Jetzt einstellen",
  },
} satisfies Translation<typeof en>;
