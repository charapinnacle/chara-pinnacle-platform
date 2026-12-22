import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The field errors of Send inquiry, Request workforce and Invite to job, which the dialogs and the server actions give.
export const connectionValidationMessages = defineMessages({
  en: {
    inquiryTooShort: (min: number) => `Write at least ${formatCount(min, "en")} characters, so the partner knows what you need.`,
    inquiryTooLong: (max: number) => `An inquiry has at most ${formatCount(max, "en")} characters.`,
    messageTooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
    noControlCharacters: "Remove the special characters.",
    selectOccupation: "Select an occupation from the list.",
    quantityRange: (max: number) => `Enter a number of workers from 1 to ${formatCount(max, "en")}.`,
    selectCountry: "Select a country from the list.",
    enterCity: "Enter the city or region.",
    cityTooLong: (max: number) => `A city or region has at most ${formatCount(max, "en")} characters.`,
    enterStartDate: "Enter the start date.",
    invalidDate: "Choose a valid date.",
    startDateInPast: "The start date cannot be in the past.",
    selectVacancy: "Select a vacancy.",
  },
  lt: {
    inquiryTooShort: (min: number) => `Parašykite bent ${formatCount(min, "lt")} simb., kad partneris suprastų, ko jums reikia.`,
    inquiryTooLong: (max: number) => `Užklausoje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    messageTooLong: (max: number) => `Žinutėje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    noControlCharacters: "Pašalinkite specialiuosius simbolius.",
    selectOccupation: "Pasirinkite profesiją iš sąrašo.",
    quantityRange: (max: number) => `Įveskite darbuotojų skaičių nuo 1 iki ${formatCount(max, "lt")}.`,
    selectCountry: "Pasirinkite šalį iš sąrašo.",
    enterCity: "Įveskite miestą arba regioną.",
    cityTooLong: (max: number) => `Miesto ar regiono pavadinime gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    enterStartDate: "Įveskite pradžios datą.",
    invalidDate: "Pasirinkite tinkamą datą.",
    startDateInPast: "Pradžios data negali būti praeityje.",
    selectVacancy: "Pasirinkite darbo skelbimą.",
  },
  ar: {
    inquiryTooShort: (min: number) =>
      `اكتب استفسارًا لا يقل عن ${plural("ar", min, { zero: `${formatCount(min, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(min, "ar")} أحرف`, many: `${formatCount(min, "ar")} حرفًا`, other: `${formatCount(min, "ar")} حرف` })} حتى يعرف الشريك ما تحتاج إليه.`,
    inquiryTooLong: (max: number) =>
      `يجب ألا يزيد الاستفسار على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
    messageTooLong: (max: number) =>
      `يجب ألا تزيد الرسالة على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
    noControlCharacters: "أزل الرموز الخاصة.",
    selectOccupation: "اختر مهنة من القائمة.",
    quantityRange: (max: number) => `أدخل عدد العمال من 1 إلى ${formatCount(max, "ar")}.`,
    selectCountry: "اختر دولة من القائمة.",
    enterCity: "أدخل المدينة أو المنطقة.",
    cityTooLong: (max: number) =>
      `يجب ألا يزيد اسم المدينة أو المنطقة على ${plural("ar", max, { zero: `${formatCount(max, "ar")} حرف`, one: "حرف واحد", two: "حرفين", few: `${formatCount(max, "ar")} أحرف`, many: `${formatCount(max, "ar")} حرفًا`, other: `${formatCount(max, "ar")} حرف` })}.`,
    enterStartDate: "أدخل تاريخ البدء.",
    invalidDate: "اختر تاريخًا صالحًا.",
    startDateInPast: "لا يمكن أن يكون تاريخ البدء في الماضي.",
    selectVacancy: "اختر وظيفة.",
  },
  pl: {
    inquiryTooShort: (min: number) =>
      `Napisz co najmniej ${formatCount(min, "pl")} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}, aby partner wiedział, czego potrzebujesz.`,
    inquiryTooLong: (max: number) =>
      `Zapytanie może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    messageTooLong: (max: number) =>
      `Wiadomość może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    noControlCharacters: "Usuń znaki specjalne.",
    selectOccupation: "Wybierz zawód z listy.",
    quantityRange: (max: number) => `Podaj liczbę pracowników od 1 do ${formatCount(max, "pl")}.`,
    selectCountry: "Wybierz kraj z listy.",
    enterCity: "Podaj miasto lub region.",
    cityTooLong: (max: number) =>
      `Miasto lub region może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    enterStartDate: "Podaj datę rozpoczęcia.",
    invalidDate: "Wybierz prawidłową datę.",
    startDateInPast: "Data rozpoczęcia nie może być w przeszłości.",
    selectVacancy: "Wybierz ofertę pracy.",
  },
  cs: {
    inquiryTooShort: (min: number) =>
      `Napište alespoň ${formatCount(min, "cs")} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}, aby partner věděl, co potřebujete.`,
    inquiryTooLong: (max: number) =>
      `Dotaz může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    messageTooLong: (max: number) =>
      `Zpráva může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    noControlCharacters: "Odstraňte speciální znaky.",
    selectOccupation: "Vyberte povolání ze seznamu.",
    quantityRange: (max: number) => `Zadejte počet pracovníků od 1 do ${formatCount(max, "cs")}.`,
    selectCountry: "Vyberte zemi ze seznamu.",
    enterCity: "Zadejte město nebo region.",
    cityTooLong: (max: number) =>
      `Město nebo region může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    enterStartDate: "Zadejte datum nástupu.",
    invalidDate: "Vyberte platné datum.",
    startDateInPast: "Datum nástupu nemůže být v minulosti.",
    selectVacancy: "Vyberte nabídku práce.",
  },
  de: {
    inquiryTooShort: (min: number) => `Schreiben Sie mindestens ${formatCount(min, "de")} Zeichen, damit der Partner weiß, was Sie brauchen.`,
    inquiryTooLong: (max: number) => `Eine Anfrage hat höchstens ${formatCount(max, "de")} Zeichen.`,
    messageTooLong: (max: number) => `Eine Nachricht hat höchstens ${formatCount(max, "de")} Zeichen.`,
    noControlCharacters: "Entfernen Sie die Sonderzeichen.",
    selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
    quantityRange: (max: number) => `Geben Sie eine Anzahl von Arbeitskräften von 1 bis ${formatCount(max, "de")} ein.`,
    selectCountry: "Wählen Sie ein Land aus der Liste.",
    enterCity: "Geben Sie die Stadt oder Region ein.",
    cityTooLong: (max: number) => `Eine Stadt oder Region hat höchstens ${formatCount(max, "de")} Zeichen.`,
    enterStartDate: "Geben Sie das Startdatum ein.",
    invalidDate: "Wählen Sie ein gültiges Datum.",
    startDateInPast: "Das Startdatum darf nicht in der Vergangenheit liegen.",
    selectVacancy: "Wählen Sie eine Stelle aus.",
  },
});
