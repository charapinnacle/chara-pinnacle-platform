import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-worker";

export default {
  availability: "Verfügbarkeit",
  availableNow: "Sofort verfügbar",
  availableFrom: (date: string) => `Verfügbar ab ${date}`,
  notAvailable: "Nicht verfügbar",
  notSet: "Nicht angegeben",
  changeAvailability: "Verfügbarkeit ändern",
  setAvailability: "Verfügbarkeit angeben",
  findWorkers: "Arbeitskräftesuche",
  visibleInFindWorkers: "In der Arbeitskräftesuche sichtbar",
  confirmBy: (date: string) => `Bitte bestätigen Sie bis ${date}, dass Ihre Karte sichtbar bleiben soll.`,
  confirmOrTurnOff: "Bestätigen oder ausschalten",
  turnOff: "Ausschalten",
  notVisibleInFindWorkers: "In der Arbeitskräftesuche nicht sichtbar",
  hiddenWhileSuspended: "Ihre Karte ist ausgeblendet, solange Ihr Konto gesperrt ist oder gelöscht wird.",
  letEmployersFind: "Lassen Sie Arbeitgeber und Personalvermittler Ihre Karte finden, ohne Ihren Namen.",
  learnMore: "Mehr erfahren<hidden> über die Arbeitskräftesuche</hidden>",
  answerContactRequests: "Kontaktanfragen beantworten",
  seeContactRequests: "Ihre Kontaktanfragen ansehen",
  contactRequestsNotCounted: "Ihre Kontaktanfragen konnten nicht gezählt werden",
  noContactRequests: "Noch keine Kontaktanfragen erhalten.",
  contactRequestsReceived: (count: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} Kontaktanfrage erhalten.`,
      other: `${formatCount(count, "de")} Kontaktanfragen erhalten.`,
    }),
  contactRequestsWaiting: (count: number, pending: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} Kontaktanfrage erhalten, davon ${formatCount(pending, "de")} unbeantwortet.`,
      other: `${formatCount(count, "de")} Kontaktanfragen erhalten, davon ${formatCount(pending, "de")} unbeantwortet.`,
    }),
  applications: "Bewerbungen",
  updated: (relative: string) => `Aktualisiert ${relative}`,
  viewAllApplications: "Alle Bewerbungen ansehen",
  searchJobs: "Jobs suchen",
  updatePassport: "CHARA Passport aktualisieren",
  addSkills: "Fähigkeiten hinzufügen",
  profileCompletion: "Profilvollständigkeit",
  findWorkersCardNotLoaded: "Ihre Karte in der Arbeitskräftesuche konnte nicht geladen werden",
  submissionRequestsNotCounted: "Ihre Anfragen zu Kandidatenvorschlägen konnten nicht gezählt werden",
  submissionRequests: "Anfragen zu Kandidatenvorschlägen",
  waitingForYourAnswer: "Warten auf Ihre Antwort",
  savedJobsNotCounted: "Ihre gespeicherten Stellen konnten nicht gezählt werden",
  savedJobs: "Gespeicherte Stellen",
  followedNotCounted: "Ihre gefolgten Unternehmen konnten nicht gezählt werden",
  followedCompanies: "Gefolgte Unternehmen",
  applicationsNotLoaded: "Ihre Bewerbungen konnten nicht geladen werden",
  noApplicationsYet: "Noch keine Bewerbungen",
  addOccupationFirst:
    "Fügen Sie zuerst Ihren Beruf zu Ihrem CHARA Passport hinzu: Sie brauchen ihn für Bewerbungen, und Arbeitgeber sehen ihn zuerst.",
  completePassport: "CHARA Passport vervollständigen",
  passportReady: "Ihr CHARA Passport ist bereit. Finden Sie eine passende Stelle und bewerben Sie sich: Jede Änderung der Phase erscheint hier.",
  browseVacancies: "Stellen durchsuchen",
  applicationsByStage: "Bewerbungen nach Phase",
} satisfies Translation<typeof en>;
