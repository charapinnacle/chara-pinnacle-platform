import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./account-closure";

export default {
  couldNotRequest: "Die Löschung konnte nicht beantragt werden",
  couldNotCancel: "Die Löschung konnte nicht abgebrochen werden",
  requested: (requestedOn: string, erasesOn: string) => `Löschung beantragt am ${requestedOn}. Ihre Daten werden am ${erasesOn} gelöscht.`,
  inProgress: "Die Frist zum Abbrechen ist abgelaufen und die Löschung läuft.",
  cancelled: "Löschung abgebrochen",
  cancelDeletion: "Löschung abbrechen",
  deleteAccount: "Konto löschen",
  confirmTitle: "Ihr Konto löschen?",
  confirmBody: (days: number) =>
    `Ihr Profil und Ihre Dokumente werden in ${days} ${plural("de", days, { one: "Tag", other: "Tagen" })} gelöscht. Ihre Bewerbungen bleiben für Arbeitgeber erhalten, ohne Ihren Namen. Bis dahin können Sie jederzeit abbrechen.`,
  cancel: "Abbrechen",
  requestedToast: "Löschung beantragt",
  requestDeletion: "Löschung beantragen",
  coolingOffEnded: "Die Frist zum Abbrechen ist abgelaufen. Ihr Konto wird gelöscht.",
  rateLimited: "Sie haben heute zu oft angefragt. Versuchen Sie es morgen erneut.",
  platformStaff: "Ihr Konto hat eine Plattformrolle. Bitten Sie zuerst einen Administrator, sie zu entfernen.",
} satisfies Translation<typeof en>;
