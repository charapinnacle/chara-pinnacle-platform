import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The field errors of a candidate submission (lib/validation/submission.ts): the partner's request to a candidate and the
// candidate's answer with the documents to share.
export const workforceSubmissionMessages = defineMessages({
  en: {
    candidateEmailRequired: "Enter the candidate's email address.",
    candidateEmailInvalid: "Enter a valid email address, like name@example.com.",
    candidateEmailTooLong: "The email address must have 254 characters or fewer.",
    noteTooLong: (max: number) => `The note must have ${formatCount(max, "en")} characters or fewer.`,
    shareConsentRequired: "Confirm that you agree to share your profile and the selected documents.",
    documentsAtMost: (max: number) => `Select at most ${max} documents`,
  },
  lt: {
    candidateEmailRequired: "Įveskite kandidato el. pašto adresą.",
    candidateEmailInvalid: "Įveskite galiojantį el. pašto adresą, pavyzdžiui, name@example.com.",
    candidateEmailTooLong: "El. pašto adresas negali būti ilgesnis nei 254 simboliai.",
    noteTooLong: (max: number) => `Pastaba negali būti ilgesnė nei ${formatCount(max, "lt")} simbolių.`,
    shareConsentRequired: "Patvirtinkite, kad sutinkate bendrinti savo profilį ir pasirinktus dokumentus.",
    documentsAtMost: (max: number) =>
      `Pasirinkite ne daugiau kaip ${formatCount(max, "lt")} ${plural("lt", max, { one: "dokumentą", few: "dokumentus", many: "dokumento", other: "dokumentų" })}`,
  },
  ar: {
    candidateEmailRequired: "أدخل البريد الإلكتروني للمرشح.",
    candidateEmailInvalid: "أدخل بريدًا إلكترونيًا صالحًا، مثل name@example.com.",
    candidateEmailTooLong: "يجب ألا يزيد البريد الإلكتروني على 254 حرفًا.",
    noteTooLong: (max: number) => `يجب ألا تزيد الملاحظة على ${formatCount(max, "ar")} حرف.`,
    shareConsentRequired: "أكّد موافقتك على مشاركة ملفك والمستندات المختارة.",
    documentsAtMost: (max: number) =>
      `اختر ${plural("ar", max, { zero: `${formatCount(max, "ar")} مستند`, one: "مستندًا واحدًا", two: "مستندين", few: `${formatCount(max, "ar")} مستندات`, many: `${formatCount(max, "ar")} مستندًا`, other: `${formatCount(max, "ar")} مستند` })} كحد أقصى`,
  },
  pl: {
    candidateEmailRequired: "Wpisz adres e-mail kandydata.",
    candidateEmailInvalid: "Wpisz prawidłowy adres e-mail, np. name@example.com.",
    candidateEmailTooLong: "Adres e-mail może mieć najwyżej 254 znaki.",
    noteTooLong: (max: number) => `Notatka może mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    shareConsentRequired: "Potwierdź, że zgadzasz się udostępnić swój profil i wybrane dokumenty.",
    documentsAtMost: (max: number) =>
      `Wybierz najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
  },
  cs: {
    candidateEmailRequired: "Zadejte e-mailovou adresu uchazeče.",
    candidateEmailInvalid: "Zadejte platnou e-mailovou adresu, například name@example.com.",
    candidateEmailTooLong: "E-mailová adresa může mít nejvýše 254 znaků.",
    noteTooLong: (max: number) => `Poznámka může mít nejvýše ${formatCount(max, "cs")} znaků.`,
    shareConsentRequired: "Potvrďte, že souhlasíte se sdílením svého profilu a vybraných dokumentů.",
    documentsAtMost: (max: number) =>
      `Vyberte nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
  },
  de: {
    candidateEmailRequired: "Geben Sie die E-Mail-Adresse des Kandidaten ein.",
    candidateEmailInvalid: "Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.",
    candidateEmailTooLong: "Die E-Mail-Adresse darf höchstens 254 Zeichen haben.",
    noteTooLong: (max: number) => `Die Notiz darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
    shareConsentRequired: "Bestätigen Sie, dass Sie Ihr Profil und die ausgewählten Dokumente teilen möchten.",
    documentsAtMost: (max: number) => `Wählen Sie höchstens ${formatCount(max, "de")} ${plural("de", max, { one: "Dokument", other: "Dokumente" })}`,
  },
});
