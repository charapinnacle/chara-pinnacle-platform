import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-network";

export default {
  eyebrow: "Partnernetzwerk",
  heading: "Für Personalvermittler und Zeitarbeitsunternehmen",
  forPartnersLink: "So funktioniert es für Partner",
  forPartnersLead:
    "Tragen Sie Ihr Unternehmen in die Partnerverzeichnisse ein, in denen Arbeitgeber nach Personalvermittlern und Zeitarbeitsunternehmen suchen.",
  howItWorks: "So funktioniert es",
  getStarted: "Jetzt starten",
  recruitmentHeading: "Personalvermittler",
  recruitmentText: "Präsentieren Sie Ihr Unternehmen dort, wo Arbeitgeber nach Personalvermittlern suchen: nach Land, Beruf und Branche.",
  staffingHeading: "Zeitarbeitsunternehmen",
  staffingText: "Zeigen Sie, welche Arbeitskräfte Sie wo bereitstellen können, damit Arbeitgeber Sie finden, wenn sie Personal brauchen.",
  employersHeading: "Finden Sie Personalvermittler und Zeitarbeitsunternehmen.",
  employersText:
    "Durchsuchen Sie die Verzeichnisse der Personalvermittler und Zeitarbeitsunternehmen nach Land, Beruf, Branche und Sprache. Die Ergebnisse sind nach den passenden Filtern sortiert; kein Unternehmen zahlt für eine bessere Platzierung.",
  directories: (recruitment: string, staffing: string) =>
    `Arbeitgeber finden gelistete Unternehmen in den Partnerverzeichnissen: <recruitment>${recruitment}</recruitment> und <staffing>${staffing}</staffing>.`,
  laterPhase: "Personalbedarfe und Personalaufträge folgen in einer späteren Phase.",
  jobOrders: "Arbeitgeber veröffentlichen ihren Personalbedarf, und gelistete Unternehmen finden ihn als <link>Personalaufträge</link>.",
  recruitmentSignUp: "Als Personalvermittler registrieren",
  staffingSignUp: "Als Zeitarbeitsunternehmen registrieren",
  recruitmentBrowse: "Personalvermittler ansehen",
  staffingBrowse: "Zeitarbeitsunternehmen ansehen",
  steps: [
    { title: "Registrieren", text: "Legen Sie ein Unternehmenskonto als Personalvermittler oder Zeitarbeitsunternehmen an." },
    {
      title: "Unternehmen beschreiben",
      text: "Ergänzen Sie Ihre Unternehmensdaten, die Länder, die Sie bedienen, und die Berufe und Branchen, in denen Sie tätig sind.",
    },
    {
      title: "Gelistet werden",
      text: "Nach einer Prüfung Ihrer Unternehmensdaten erscheint Ihr Profil in den Partnerverzeichnissen, die Arbeitgeber durchsuchen.",
    },
  ],
} satisfies Translation<typeof en>;
