import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applications";

export default {
  list: {
    title: "Meine Bewerbungen",
    description: "Die Stellen, auf die Sie sich beworben haben, mit der neuesten Änderung zuerst.",
    emptyTitle: "Sie haben sich noch auf keine Stelle beworben",
    emptyDescription: "Bewerbungen, die Sie senden, erscheinen hier mit ihrer Phase.",
    findVacancies: "Stellen finden",
    noMoreOnPage: "Keine weiteren Bewerbungen auf dieser Seite",
    backToFirstPage: "Zurück zur ersten Seite",
    noneInStage: "Keine Bewerbungen in dieser Phase",
    clearFilter: "Filter zurücksetzen",
    appliedOn: (date: string) => `Beworben am <time>${date}</time>`,
    lastUpdate: (date: string) => `Letzte Änderung <time>${date}</time>`,
    pagination: "Seitennavigation",
    previousPage: "Vorherige Seite",
    page: (page: number) => `Seite ${page}`,
    nextPage: "Nächste Seite",
  },
  detail: {
    title: "Bewerbung",
    alreadyApplied: "Sie haben sich bereits auf diese Stelle beworben. Hier ist Ihre Bewerbung.",
    stage: "Phase",
    applied: "Beworben am",
    nextHeading: "Wie es normalerweise weitergeht",
    viewVacancy: "Stelle ansehen",
    coverNote: "Ihr Anschreiben",
    timeline: "Verlauf",
    nextSteps: {
      applied: "Der Arbeitgeber hat Ihre Bewerbung erhalten. Arbeitgeber öffnen neue Bewerbungen meist zuerst, daher sollte Ihre bald angesehen werden.",
      viewed: "Der Arbeitgeber hat Ihre Bewerbung geöffnet. Er kann Sie in die engere Wahl nehmen, zum Gespräch einladen oder sich gegen eine Fortsetzung entscheiden.",
      shortlisted: "Der Arbeitgeber hat Sie in die engere Wahl genommen. Meist meldet er sich, um ein Gespräch zu vereinbaren oder weitere Informationen anzufordern.",
      interview: "Der Arbeitgeber möchte mit Ihnen sprechen. Achten Sie auf Ihre E-Mails mit Datum und Uhrzeit und bereiten Sie Ihre Fragen vor.",
      offer: "Der Arbeitgeber hat Ihnen ein Angebot gemacht. Lesen Sie es sorgfältig und fragen Sie nach allem Unklaren, bevor Sie annehmen.",
      hired: "Sie wurden für diese Stelle eingestellt. Der Arbeitgeber informiert Sie über die nächsten Schritte, etwa Unterlagen und Ihr Startdatum.",
      rejected: "Sie wurden für diese Stelle nicht ausgewählt. Das betrifft Ihre anderen Bewerbungen nicht, und Sie können sich weiter auf andere Stellen bewerben.",
      withdrawn: "Sie haben diese Bewerbung zurückgezogen. Der Arbeitgeber hat keinen Zugriff mehr auf die geteilten Dokumente.",
    },
    actors: { you: "Von Ihnen", employer: "Vom Arbeitgeber", system: "Automatisch" },
    notes: { you: "Ihre Notiz", employer: "Nachricht vom Arbeitgeber", system: "Notiz" },
  },
  apply: {
    title: "Bewerben",
    applyFor: (title: string) => `Bewerbung: ${title}`,
    completePassport: "Vervollständigen Sie Ihren CHARA Passport, bevor Sie sich bewerben",
  },
} satisfies Translation<typeof en>;
