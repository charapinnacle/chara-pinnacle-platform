import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./errors";

export default {
  fault: (reference: string) => `Wystąpił błąd po naszej stronie i nic nie zostało zmienione. Spróbuj ponownie później. Numer referencyjny: ${reference}.`,
  genericFailure: "Nie udało się wykonać tej operacji. Spróbuj ponownie.",
  rateLimited: "Zbyt wiele prób. Spróbuj ponownie za kilka minut.",
  tryAgainIn: (minutes: number) => `za ${minutes} ${plural("pl", minutes, { one: "minutę", few: "minuty", many: "minut", other: "minuty" })}`,
  rateLimitedFor: (minutes: number) =>
    `Zbyt wiele prób. Spróbuj ponownie za ${minutes} ${plural("pl", minutes, { one: "minutę", few: "minuty", many: "minut", other: "minuty" })}.`,
  suspended: "To konto jest zawieszone. Powody znajdziesz w wysłanej do Ciebie wiadomości e-mail.",
  enterEmail: "Podaj adres e-mail.",
  invalidEmail: "Podaj prawidłowy adres e-mail.",
  emailTooLong: "Adres e-mail może mieć najwyżej 254 znaki.",
} satisfies Translation<typeof en>;
