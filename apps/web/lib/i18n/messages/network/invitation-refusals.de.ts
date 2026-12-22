import { type Translation } from "@/lib/i18n/messages";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { en } from "./invitation-refusals";

export default {
  releaseOff: "Einladungen können derzeit nicht geändert werden.",
  suspended: "Diese Organisation ist gesperrt, daher können ihre Einladungen nicht geändert werden.",
  notAllowed: "Sie dürfen die Einladungen dieses Unternehmens nicht ändern.",
  notFound: "Diese Einladung oder dieser Bedarf wurde nicht gefunden. Laden Sie die Seite neu.",
  notOpen: "Partner können nur zu einem offenen Bedarf eingeladen werden. Laden Sie die Seite neu.",
  unavailable: "Ein ausgewählter Partner kann nicht mehr eingeladen werden, daher wurde niemand eingeladen. Laden Sie die Seite neu und wählen Sie erneut.",
  tooMany: "Wählen Sie 1 bis 25 verschiedene Partner.",
  dailyCap: "Ihr Unternehmen hat in 24 Stunden die höchste zulässige Zahl an Partnereinladungen gesendet, daher wurde niemand eingeladen. Versuchen Sie es morgen erneut.",
  tooManyChanges: "Heute wurden zu viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
  reason: "Schreiben Sie höchstens 500 Zeichen, ohne Sonderzeichen.",
  limitReached: "Das Limit Ihres Tarifs für Einladungen zu diesem Bedarf ist erreicht.",
  cannotWithdraw: (status: string) => `Diese Einladung kann nicht mehr zurückgezogen werden. Status: ${status}. Laden Sie die Seite neu.`,
  cannotAnswer: (status: string) => `Diese Einladung kann nicht mehr beantwortet werden. Status: ${status}. Laden Sie die Seite neu.`,
  statusInSentence: { employer: invitationStatusMessages("de").employer, partner: invitationStatusMessages("de").partner },
} satisfies Translation<typeof en>;
