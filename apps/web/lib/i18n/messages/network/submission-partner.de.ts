import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-partner";

export default {
  title: "Kandidatenvorschläge",
  description:
    "Die Kandidaten, die Ihr Unternehmen Arbeitgebern vorschlagen wollte, die neuesten zuerst. Ein Kandidat wird erst vorgeschlagen, wenn er zustimmt.",
  candidates: "Kandidaten",
  submitCandidate: "Kandidaten vorschlagen",
  cannotSubmitMore: "Ihr Unternehmen kann für diesen Bedarf derzeit keine weiteren Kandidaten vorschlagen.",
  seeResponse: "Ihr Angebot ansehen",
  newIntro:
    "Der Kandidat erhält eine Anfrage per E-Mail und in seinem Konto als Arbeitskraft oder eine Einladung, eines zu erstellen. Beim Arbeitgeber kommt nichts an, bis der Kandidat zustimmt und auswählt, welche Dokumente er teilt.",
  usage: (used: number, limit: number) => `${formatCount(used, "de")} von ${formatCount(limit, "de")} Kandidatenvorschlägen in diesem Monat genutzt`,
  seeRequirementCandidates: "Kandidaten für diesen Bedarf ansehen",
  cannotSubmit:
    "Ihr Unternehmen kann für diesen Bedarf derzeit keine Kandidaten vorschlagen: Der Arbeitgeber muss Ihr Unternehmen auswählen oder ihm Kandidatenvorschläge erlauben, und der Bedarf muss offen sein.",
  emptyTitle: "Noch keine Kandidaten vorgeschlagen",
  emptyCanSubmit: "Bitten Sie einen Kandidaten um die Erlaubnis, ihn vorzuschlagen. Der Arbeitgeber sieht den Kandidaten, sobald er zustimmt.",
  emptyCannotSubmit:
    "Sobald der Arbeitgeber Ihr Unternehmen auswählt oder ihm Kandidatenvorschläge erlaubt, können Sie Kandidaten um die Erlaubnis bitten, sie vorzuschlagen.",
  seeResponses: "Ihre Angebote ansehen",
  cursorIgnored: "Diese Seite gibt es nicht mehr, daher werden die neuesten Kandidaten angezeigt.",
  count: (count: number) => `${formatCount(count, "de")} ${count === 1 ? "Kandidat" : "Kandidaten"}`,
  newest: (count: number) => `Die neuesten ${formatCount(count, "de")} ${count === 1 ? "Kandidat" : "Kandidaten"}`,
  hidden: "Durch Moderation ausgeblendet",
  hiddenEffect: "Der Arbeitgeber sieht diesen Kandidaten nicht mehr.",
  seeReasons: "Gründe und Einspruchsmöglichkeiten ansehen",
  yourNote: (note: string) => `Ihre Notiz: ${note}`,
  stagesOf: (name: string) => `Phasen von ${name}`,
  stagesOfCandidate: "Phasen des Kandidaten",
  showMore: "Weitere Kandidaten anzeigen",
  firstPage: "Zurück zur ersten Seite",
  nextSteps: {
    awaiting_candidate: "Der Kandidat hat noch nicht geantwortet. Beim Arbeitgeber kommt nichts an, bis er zustimmt.",
    declined_by_candidate: "Der Kandidat hat abgelehnt. Mit dem Arbeitgeber wurde nichts geteilt.",
    expired: "Der Kandidat hat nicht rechtzeitig geantwortet. Mit dem Arbeitgeber wurde nichts geteilt.",
    submitted: "Der Kandidat hat zugestimmt. Der Arbeitgeber kann das Profil und die vom Kandidaten gewählten Dokumente sehen.",
    viewed: "Der Arbeitgeber hat das Profil des Kandidaten geöffnet.",
    shortlisted: "Der Arbeitgeber hat den Kandidaten in die engere Wahl genommen.",
    interview: "Der Arbeitgeber führt ein Vorstellungsgespräch mit dem Kandidaten.",
    offer: "Der Arbeitgeber macht dem Kandidaten ein Angebot.",
    hired: "Der Arbeitgeber hat den Kandidaten als eingestellt markiert.",
    rejected: "Der Arbeitgeber hat den Kandidaten nicht ausgewählt.",
    withdrawn: "Der Kandidat hat zurückgezogen. Der Arbeitgeber kann die Dokumente nicht mehr öffnen.",
  },
  closedNextStep:
    "Kandidatenvorschläge sind für Ihr Unternehmen bei diesem Bedarf geschlossen, daher endete diese Anfrage, bevor der Kandidat geantwortet hat. Mit dem Arbeitgeber wurde nichts geteilt.",
} satisfies Translation<typeof en>;
