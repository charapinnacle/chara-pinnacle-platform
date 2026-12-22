import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./errors";

export default {
  fault: (reference: string) => `Na naší straně došlo k chybě a nic se nezměnilo. Zkuste to prosím později. Reference: ${reference}.`,
  genericFailure: "Požadavek se nepodařilo dokončit. Zkuste to znovu.",
  rateLimited: "Příliš mnoho pokusů. Zkuste to znovu za několik minut.",
  tryAgainIn: (minutes: number) => `za ${minutes} ${plural("cs", minutes, { one: "minutu", few: "minuty", many: "minuty", other: "minut" })}`,
  rateLimitedFor: (minutes: number) =>
    `Příliš mnoho pokusů. Zkuste to znovu za ${minutes} ${plural("cs", minutes, { one: "minutu", few: "minuty", many: "minuty", other: "minut" })}.`,
  suspended: "Tento účet je pozastaven. Důvody najdete v e-mailu, který jsme vám poslali.",
  enterEmail: "Zadejte e-mailovou adresu.",
  invalidEmail: "Zadejte platnou e-mailovou adresu.",
  emailTooLong: "E-mailová adresa může mít nejvýše 254 znaků.",
} satisfies Translation<typeof en>;
