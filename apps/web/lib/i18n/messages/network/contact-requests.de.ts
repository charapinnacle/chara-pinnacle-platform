import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests";

export default {
  title: "Kontaktanfragen",
  received: (date: string) => `Erhalten am <time>${date}</time>`,
  invitesToApply: (title: string) => `Lädt Sie ein, sich auf <link>${title}</link> zu bewerben`,
  report: "Diese Anfrage melden",
  reportFrom: (organization: string) => ` von ${organization}`,
  descriptionFull:
    "Unternehmen, die Ihre Karte in der Arbeitskräftesuche gefunden haben, bitten darum, Sie zu kontaktieren. Sie zeigen Ihr vollständiges Profil, daher sehen sie Ihren Namen und Ihre Dokumente, aber nicht Ihre Kontaktdaten.",
  descriptionCard:
    "Unternehmen, die Ihre Karte in der Arbeitskräftesuche gefunden haben, bitten darum, Sie zu kontaktieren. Sie sehen Ihren Namen und Ihre Kontaktdaten nur, wenn Sie annehmen.",
  emptyTitle: "Keine Kontaktanfragen",
  emptyDescription: "Wenn ein Unternehmen, das Ihre Karte in der Arbeitskräftesuche gefunden hat, Sie kontaktieren möchte, erscheint die Anfrage hier.",
  seeCard: "Ihre Karte in der Arbeitskräftesuche ansehen",
  waitingHeading: "Warten auf Ihre Antwort",
  noneWaiting: "Keine Anfrage wartet auf Ihre Antwort.",
  acceptingFull: (organization: string) => `Wenn Sie annehmen, beginnt eine Unterhaltung mit ${organization}. Ihre Kontaktdaten bleiben privat.`,
  acceptingCard: (organization: string) =>
    `Wenn Sie annehmen, wird Ihr Vor- und Nachname nur ${organization} mitgeteilt und eine Unterhaltung beginnt. Ihre Dokumente bleiben privat, bis Sie sich bewerben oder sie teilen.`,
  answerBy: (date: string) => `Antworten Sie bis zum <time>${date}</time>.`,
  earlierHeading: "Frühere Anfragen",
  openConversationWithCompany: (organization: string) => `Unterhaltung mit ${organization} öffnen`,
  orgDescription:
    "Anfragen, die Ihre Organisation über die Arbeitskräftesuche an Arbeitskräfte gesendet hat. Der Name einer Arbeitskraft wird erst angezeigt, wenn sie annimmt.",
  workerGone: "Arbeitskraft nicht mehr sichtbar",
  sent: (date: string) => `Gesendet am <time>${date}</time>`,
  sentByYou: (date: string) => `Von Ihnen gesendet am <time>${date}</time>`,
  vacancy: (title: string) => `Stelle: ${title}`,
  hiddenTitle: "Durch Moderation ausgeblendet.",
  hiddenBody: "Die Arbeitskraft sieht diese Anfrage nicht mehr und kann nicht darauf antworten.",
  appeal: "Gründe und Widerspruchsmöglichkeit ansehen",
  closesOn: (date: string) => `Die Anfrage wird am <time>${date}</time> geschlossen.`,
  openConversationWithWorker: (worker: string) => `Unterhaltung mit ${worker} öffnen`,
  filterLabel: "Nach Status filtern",
  filters: { all: "Alle", pending: "Wartend", accepted: "Angenommen", declined: "Abgelehnt", expired: "Keine Antwort", withdrawn: "Zurückgezogen" },
  emptyFiltered: "Keine Kontaktanfragen mit diesem Status",
  emptyOrgTitle: "Noch keine Kontaktanfragen",
  emptyOrgDescription:
    "Senden Sie eine Kontaktanfrage von der Karte einer Arbeitskraft in der Arbeitskräftesuche. Die Arbeitskraft entscheidet, ob sie Ihnen ihren Namen mitteilt.",
  findWorkers: "Arbeitskräfte finden",
  older: "Ältere Anfragen anzeigen",
  newest: "Zurück zu den neuesten",
} satisfies Translation<typeof en>;
