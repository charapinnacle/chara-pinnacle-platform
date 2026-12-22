import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-submission";

export default {
  candidateEmailRequired: "Wpisz adres e-mail kandydata.",
  candidateEmailInvalid: "Wpisz prawidłowy adres e-mail, np. name@example.com.",
  candidateEmailTooLong: "Adres e-mail może mieć najwyżej 254 znaki.",
  noteTooLong: (max: number) => `Notatka może mieć najwyżej ${formatCount(max, "pl")} znaków.`,
  shareConsentRequired: "Potwierdź, że zgadzasz się udostępnić swój profil i wybrane dokumenty.",
  documentsAtMost: (max: number) =>
    `Wybierz najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
} satisfies Translation<typeof en>;
