import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-answer";

export default {
  yourAnswer: "Ihre Antwort",
  seesAnswer: (employer: string) => `${employer} sieht, ob Ihr Unternehmen annimmt oder ablehnt. Eine Antwort kann nicht geändert werden.`,
  accept: "Annehmen",
  decline: "Ablehnen",
  acceptTitle: "Diese Einladung annehmen?",
  declineTitle: "Diese Einladung ablehnen?",
  notAccepted: "Die Einladung wurde nicht angenommen",
  acceptFinal: (employer: string) =>
    `Dies ist endgültig: ${employer} sieht, dass Ihr Unternehmen angenommen hat, und die Einladung kann nicht mehr abgelehnt werden. Danach verfassen Sie Ihr Angebot zum Bedarf.`,
  cancel: "Abbrechen",
  accepting: "Wird angenommen",
  acceptInvitation: "Einladung annehmen",
  accepted: "Sie haben die Einladung angenommen",
  notDeclined: "Die Einladung wurde nicht abgelehnt",
  declined: "Sie haben die Einladung abgelehnt",
  declineFinal: "Dies ist endgültig: Ihr Unternehmen kann über diese Einladung kein Angebot mehr zu diesem Bedarf abgeben.",
  reasonLabel: "Grund (optional)",
  reasonDescription: (employer: string, count: string) => `${employer} liest den Grund. ${count}.`,
  declineInvitation: "Einladung ablehnen",
  errors: {
    atMost: (max: number) => `Schreiben Sie höchstens ${max} Zeichen.`,
    specialCharacters: "Entfernen Sie die Sonderzeichen aus dem Grund.",
  },
} satisfies Translation<typeof en>;
