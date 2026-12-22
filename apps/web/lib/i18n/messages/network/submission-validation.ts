import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The field errors of a submitted candidate's stage change and internal note.
export const submissionValidationMessages = defineMessages({
  en: {
    chooseStage: "Choose a stage.",
    reasonAtLeast: (min: number) => `Enter a reason of at least ${min} characters`,
    enterNote: "Enter a note.",
    noteAtMost: (max: number) => `Note must be at most ${max} characters`,
  },
  lt: {
    chooseStage: "Pasirinkite etapą.",
    reasonAtLeast: (min: number) => `Įveskite priežastį (mažiausiai ${min} simb.)`,
    enterNote: "Įveskite pastabą.",
    noteAtMost: (max: number) => `Pastaboje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  },
  ar: {
    chooseStage: "اختر مرحلة.",
    reasonAtLeast: (min: number) =>
      `أدخل سببًا لا يقل عن ${min} ${plural("ar", min, { one: "حرف", two: "حرف", few: "أحرف", many: "حرفًا", other: "حرف" })}`,
    enterNote: "أدخل ملاحظة.",
    noteAtMost: (max: number) =>
      `يجب ألا تزيد الملاحظة على ${formatCount(max, "ar")} ${plural("ar", max, { one: "حرف", two: "حرف", few: "أحرف", many: "حرفًا", other: "حرف" })}`,
  },
  pl: {
    chooseStage: "Wybierz etap.",
    reasonAtLeast: (min: number) =>
      `Powód musi mieć co najmniej ${min} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
    enterNote: "Wpisz notatkę.",
    noteAtMost: (max: number) =>
      `Notatka może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
  },
  cs: {
    chooseStage: "Vyberte fázi.",
    reasonAtLeast: (min: number) =>
      `Důvod musí mít alespoň ${min} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
    enterNote: "Zadejte poznámku.",
    noteAtMost: (max: number) =>
      `Poznámka může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
  },
  de: {
    chooseStage: "Wählen Sie eine Phase.",
    reasonAtLeast: (min: number) => `Geben Sie einen Grund mit mindestens ${min} Zeichen ein`,
    enterNote: "Geben Sie eine Notiz ein.",
    noteAtMost: (max: number) => `Die Notiz darf höchstens ${formatCount(max, "de")} Zeichen lang sein`,
  },
});
