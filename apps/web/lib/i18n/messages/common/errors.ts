import { defineMessages, plural } from "@/lib/i18n/messages";

// The refusals every server action can give: a failure, a rate limit, a suspended account, an invalid email address.
export const errorMessages = defineMessages({
  en: {
    fault: (reference: string) => `Something went wrong on our side and nothing was changed. Please try again later. Reference: ${reference}.`,
    genericFailure: "We could not complete this request. Try again.",
    rateLimited: "Too many attempts. Try again in a few minutes.",
    tryAgainIn: (minutes: number) => `in ${minutes} ${plural("en", minutes, { one: "minute", other: "minutes" })}`,
    rateLimitedFor: (minutes: number) => `Too many attempts. Try again in ${minutes} ${plural("en", minutes, { one: "minute", other: "minutes" })}.`,
    suspended: "This account is suspended. See the email we sent you for the reasons.",
    enterEmail: "Enter your email address.",
    invalidEmail: "Enter a valid email address.",
    emailTooLong: "Email address must be 254 characters or fewer.",
  },
  lt: {
    fault: (reference: string) => `Mūsų pusėje įvyko klaida, nieko nepakeista. Bandykite vėliau. Nuoroda: ${reference}.`,
    genericFailure: "Nepavyko įvykdyti užklausos. Bandykite dar kartą.",
    rateLimited: "Per daug bandymų. Bandykite dar kartą po kelių minučių.",
    tryAgainIn: (minutes: number) => `po ${minutes} ${plural("lt", minutes, { one: "minutės", few: "minučių", many: "minutės", other: "minučių" })}`,
    rateLimitedFor: (minutes: number) =>
      `Per daug bandymų. Bandykite dar kartą po ${minutes} ${plural("lt", minutes, { one: "minutės", few: "minučių", many: "minutės", other: "minučių" })}.`,
    suspended: "Ši paskyra sustabdyta. Priežastys nurodytos mūsų atsiųstame el. laiške.",
    enterEmail: "Įveskite el. pašto adresą.",
    invalidEmail: "Įveskite galiojantį el. pašto adresą.",
    emailTooLong: "El. pašto adresas negali būti ilgesnis nei 254 simboliai.",
  },
  ar: {
    fault: (reference: string) => `حدث خطأ من جهتنا ولم يتغيّر شيء. يُرجى المحاولة لاحقًا. المرجع: ${reference}.`,
    genericFailure: "تعذّر إتمام هذا الطلب. حاول مرة أخرى.",
    rateLimited: "محاولات كثيرة جدًا. حاول مرة أخرى بعد بضع دقائق.",
    tryAgainIn: (minutes: number) =>
      `بعد ${plural("ar", minutes, { zero: `${minutes} دقيقة`, one: "دقيقة واحدة", two: "دقيقتين", few: `${minutes} دقائق`, many: `${minutes} دقيقة`, other: `${minutes} دقيقة` })}`,
    rateLimitedFor: (minutes: number) =>
      `محاولات كثيرة جدًا. حاول مرة أخرى بعد ${plural("ar", minutes, { zero: `${minutes} دقيقة`, one: "دقيقة واحدة", two: "دقيقتين", few: `${minutes} دقائق`, many: `${minutes} دقيقة`, other: `${minutes} دقيقة` })}.`,
    suspended: "هذا الحساب معلّق. راجع البريد الإلكتروني الذي أرسلناه إليك لمعرفة الأسباب.",
    enterEmail: "أدخل بريدك الإلكتروني.",
    invalidEmail: "أدخل بريدًا إلكترونيًا صالحًا.",
    emailTooLong: "يجب ألا يزيد البريد الإلكتروني على 254 حرفًا.",
  },
  pl: {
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
  },
  cs: {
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
  },
  de: {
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
  },
});
