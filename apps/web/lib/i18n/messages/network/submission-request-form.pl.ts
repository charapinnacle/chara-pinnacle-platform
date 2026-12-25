import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-request-form";

export default {
  notSent: "Prośba nie została wysłana",
  sent: "Prośba wysłana",
  alreadyWaiting: "Prośba na ten adres już czekała na odpowiedź kandydata.",
  emailLabel: "Adres e-mail kandydata",
  emailHelp: (max: number) =>
    `Kandydat otrzyma prośbę na ten adres i odpowie na nią na swoim koncie pracownika. Maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  noteLabel: "Notatka dla kandydata (opcjonalnie)",
  noteHelp: (counter: string) => `Notatkę przeczyta kandydat, a po jego zgodzie także pracodawca. ${counter}.`,
  sending: "Wysyłanie",
  send: "Wyślij prośbę",
} satisfies Translation<typeof en>;
