import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./errors";

export default {
  fault: (reference: string) => `Bei uns ist ein Fehler aufgetreten, und es wurde nichts geändert. Bitte versuchen Sie es später erneut. Referenz: ${reference}.`,
  genericFailure: "Die Anfrage konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
  rateLimited: "Zu viele Versuche. Versuchen Sie es in einigen Minuten erneut.",
  tryAgainIn: (minutes: number) => `in ${minutes} ${plural("de", minutes, { one: "Minute", other: "Minuten" })}`,
  rateLimitedFor: (minutes: number) =>
    `Zu viele Versuche. Versuchen Sie es in ${minutes} ${plural("de", minutes, { one: "Minute", other: "Minuten" })} erneut.`,
  suspended: "Dieses Konto ist gesperrt. Die Gründe finden Sie in der E-Mail, die wir Ihnen gesendet haben.",
  enterEmail: "Geben Sie Ihre E-Mail-Adresse ein.",
  invalidEmail: "Geben Sie eine gültige E-Mail-Adresse ein.",
  emailTooLong: "Die E-Mail-Adresse darf höchstens 254 Zeichen lang sein.",
} satisfies Translation<typeof en>;
