import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./account-closure";

export default {
  couldNotRequest: "Nie udało się zlecić usunięcia",
  couldNotCancel: "Nie udało się anulować usunięcia",
  requested: (requestedOn: string, erasesOn: string) => `Usunięcie zlecono ${requestedOn}. Twoje dane zostaną usunięte ${erasesOn}.`,
  inProgress: "Czas na anulowanie minął i usuwanie jest w toku.",
  cancelled: "Anulowano usunięcie",
  cancelDeletion: "Anuluj usunięcie",
  deleteAccount: "Usuń konto",
  confirmTitle: "Usunąć konto?",
  confirmBody: (days: number) =>
    `Twój profil i dokumenty zostaną usunięte za ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}. Twoje aplikacje pozostaną u pracodawców, ale bez twojego imienia i nazwiska. Do tego czasu możesz w każdej chwili anulować.`,
  cancel: "Anuluj",
  requestedToast: "Zlecono usunięcie",
  requestDeletion: "Zleć usunięcie",
  coolingOffEnded: "Czas na anulowanie minął. Twoje konto jest usuwane.",
  rateLimited: "Dziś wysłano zbyt wiele próśb. Spróbuj ponownie jutro.",
  platformStaff: "Twoje konto ma rolę na platformie. Najpierw poproś administratora o jej usunięcie.",
} satisfies Translation<typeof en>;
