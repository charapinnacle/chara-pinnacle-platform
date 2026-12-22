import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-submission";

export default {
  candidateEmailRequired: "Zadejte e-mailovou adresu uchazeče.",
  candidateEmailInvalid: "Zadejte platnou e-mailovou adresu, například name@example.com.",
  candidateEmailTooLong: "E-mailová adresa může mít nejvýše 254 znaků.",
  noteTooLong: (max: number) => `Poznámka může mít nejvýše ${formatCount(max, "cs")} znaků.`,
  shareConsentRequired: "Potvrďte, že souhlasíte se sdílením svého profilu a vybraných dokumentů.",
  documentsAtMost: (max: number) =>
    `Vyberte nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
} satisfies Translation<typeof en>;
