import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-presentation";

export default {
  sentStatus: { pending: "Wartet auf die Arbeitskraft", accepted: "Angenommen", declined: "Abgelehnt", expired: "Keine Antwort", withdrawn: "Zurückgezogen" },
  receivedStatus: { pending: "Wartet auf Ihre Antwort", accepted: "Angenommen", declined: "Abgelehnt", expired: "Abgelaufen", withdrawn: "Vom Unternehmen zurückgezogen" },
  receivedNextSteps: {
    pending: "Nehmen Sie an, um diesem Unternehmen Ihren Vor- und Nachnamen mitzuteilen und eine Unterhaltung zu beginnen, oder lehnen Sie ab.",
    accepted: "Sie haben diesem Unternehmen Ihren Namen mitgeteilt. Fahren Sie in der Unterhaltung fort.",
    declined: "Sie haben abgelehnt. Dieses Unternehmen kann Sie 90 Tage lang nicht erneut kontaktieren.",
    expired: "Sie haben nicht innerhalb von 30 Tagen geantwortet, daher wurde die Anfrage geschlossen. Es wurde nichts geteilt.",
    withdrawn: "Das Unternehmen hat diese Anfrage zurückgezogen. Es wurde nichts geteilt.",
  },
  sentNextSteps: {
    pending: "Die Arbeitskraft entscheidet, ob sie Ihnen ihren Namen mitteilt. Solange die Anfrage wartet, können Sie sie zurückziehen.",
    accepted: "Die Arbeitskraft hat Ihnen ihren Namen mitgeteilt. Fahren Sie in der Unterhaltung fort.",
    declined: (again: string) => `Die Arbeitskraft hat abgelehnt. ${again}`,
    expired: (days: number, again: string) =>
      `Die Arbeitskraft hat nicht innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} geantwortet. ${again}`,
    withdrawn: (again: string) => `Sie haben diese Anfrage zurückgezogen. ${again}`,
  },
  askAgainFrom: (date: string) => `Ihre Organisation kann dieser Arbeitskraft ab dem ${date} eine neue Anfrage senden.`,
  askAgainNow: "Sie können über die Arbeitskräftesuche eine neue Anfrage senden.",
  withdrawConfirm: (again: string) => `Die Arbeitskraft kann nicht mehr darauf antworten. Dies kann nicht rückgängig gemacht werden. ${again}`,
  refusals: {
    declinedRecently: "Diese Arbeitskraft hat in den letzten 90 Tagen eine Anfrage Ihrer Organisation abgelehnt.",
    alreadyAccepted: "Diese Arbeitskraft hat bereits eine Anfrage Ihrer Organisation angenommen. Fahren Sie unter „Nachrichten“ fort.",
    sentRecently: "Ihre Organisation hat dieser Arbeitskraft in den letzten 30 Tagen bereits eine Anfrage gesendet.",
    perDay: "Ihre Organisation hat ihre Kontaktanfragen für heute ausgeschöpft. Versuchen Sie es morgen erneut.",
    tooManyChanges: "Zu viele Änderungen in kurzer Zeit. Bitte versuchen Sie es später erneut.",
    directHiringBlocked: "Eine Direkteinstellung aus dem Land dieser Arbeitskraft in das Zielland ist nicht erlaubt, daher kann keine Anfrage gesendet werden.",
    licensedPartnerRequired:
      "Für eine Einstellung aus dem Land dieser Arbeitskraft in das Zielland ist ein lizenzierter Personalvermittler nötig, daher kann Ihre Organisation die Arbeitskraft nicht direkt kontaktieren.",
    notVisible: "Diese Arbeitskraft ist in der Arbeitskräftesuche nicht mehr sichtbar.",
    jobNotOpen: "Die Stelle ist nicht mehr offen. Wählen Sie eine andere oder senden Sie die Anfrage ohne Stelle.",
    notInPlan: "Die Arbeitskräftesuche ist Teil der kostenpflichtigen Tarife.",
    findWorkersOff: "Die Arbeitskräftesuche ist derzeit nicht verfügbar.",
    noLongerWaitingForYou: "Diese Anfrage wartet nicht mehr auf Ihre Antwort.",
    notAvailable: "Diese Anfrage ist nicht verfügbar.",
    noLongerWaitingForWorker: "Diese Anfrage wartet nicht mehr auf die Arbeitskraft.",
  },
} satisfies Translation<typeof en>;
