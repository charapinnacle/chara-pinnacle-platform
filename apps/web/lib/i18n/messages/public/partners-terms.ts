import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// A partner's standard terms and track record: the refusals of their form and the lines of the public profile.
export const partnersTermsMessages = defineMessages({
  en: {
    errors: {
      noteTooLong: (max: number) => `Write at most ${formatCount(max, "en")} characters.`,
      noteCharacters: "Remove line breaks and special characters.",
      placements: (max: number) => `Enter a whole number from 0 to ${formatCount(max, "en")}.`,
      countries: (max: number) => `Choose at most ${formatCount(max, "en")} countries.`,
    },
    lines: {
      noGuarantee: "No replacement guarantee",
      freeReplacement: (days: number) =>
        `Free replacement within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}`,
      shortestAssignment: (weeks: number) =>
        `Shortest assignment ${formatCount(weeks, "en")} ${plural("en", weeks, { one: "week", other: "weeks" })}`,
      placed: (count: number) =>
        `${formatCount(count, "en")} ${plural("en", count, { one: "worker", other: "workers" })} placed in the last 12 months`,
      placedIn: (countries: string) => `Placed in ${countries}`,
      listSeparator: ", ",
    },
  },
  lt: {
    errors: {
      noteTooLong: (max: number) => `Rašykite ne daugiau kaip ${formatCount(max, "lt")} simb.`,
      noteCharacters: "Pašalinkite eilučių lūžius ir specialiuosius simbolius.",
      placements: (max: number) => `Įveskite sveikąjį skaičių nuo 0 iki ${formatCount(max, "lt")}.`,
      countries: (max: number) =>
        `Pasirinkite ne daugiau kaip ${formatCount(max, "lt")} ${plural("lt", max, { one: "šalį", few: "šalis", many: "šalies", other: "šalių" })}.`,
    },
    lines: {
      noGuarantee: "Be pakeitimo garantijos",
      freeReplacement: (days: number) =>
        `Nemokamas pakeitimas per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
      shortestAssignment: (weeks: number) =>
        `Trumpiausias darbo laikotarpis: ${formatCount(weeks, "lt")} ${plural("lt", weeks, { one: "savaitė", few: "savaitės", many: "savaitės", other: "savaičių" })}`,
      placed: (count: number) => `Per pastaruosius 12 mėnesių įdarbinta darbuotojų: ${formatCount(count, "lt")}`,
      placedIn: (countries: string) => `Įdarbinta šalyse: ${countries}`,
      listSeparator: ", ",
    },
  },
  ar: {
    errors: {
      noteTooLong: (max: number) => `اكتب ${formatCount(max, "ar")} حرف كحد أقصى.`,
      noteCharacters: "احذف فواصل الأسطر والأحرف الخاصة.",
      placements: (max: number) => `أدخل عددًا صحيحًا من 0 إلى ${formatCount(max, "ar")}.`,
      countries: (max: number) => `يمكنك اختيار ${formatCount(max, "ar")} من البلدان كحد أقصى.`,
    },
    lines: {
      noGuarantee: "لا يوجد ضمان استبدال",
      freeReplacement: (days: number) =>
        `استبدال مجاني خلال ${plural("ar", days, {
          zero: `${formatCount(days, "ar")} يوم`,
          one: "يوم واحد",
          two: "يومين",
          few: `${formatCount(days, "ar")} أيام`,
          many: `${formatCount(days, "ar")} يومًا`,
          other: `${formatCount(days, "ar")} يوم`,
        })}`,
      shortestAssignment: (weeks: number) =>
        `أقصر مدة تعيين: ${plural("ar", weeks, {
          zero: `${formatCount(weeks, "ar")} أسبوع`,
          one: "أسبوع واحد",
          two: "أسبوعان",
          few: `${formatCount(weeks, "ar")} أسابيع`,
          many: `${formatCount(weeks, "ar")} أسبوعًا`,
          other: `${formatCount(weeks, "ar")} أسبوع`,
        })}`,
      placed: (count: number) => `العمال الذين تم توظيفهم في آخر 12 شهرًا: ${formatCount(count, "ar")}`,
      placedIn: (countries: string) => `بلدان التوظيف: ${countries}`,
      listSeparator: "، ",
    },
  },
  pl: {
    errors: {
      noteTooLong: (max: number) =>
        `Wpisz maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
      noteCharacters: "Usuń podziały wierszy i znaki specjalne.",
      placements: (max: number) => `Podaj liczbę całkowitą od 0 do ${formatCount(max, "pl")}.`,
      countries: (max: number) =>
        `Wybierz maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "kraj", few: "kraje", many: "krajów", other: "kraju" })}.`,
    },
    lines: {
      noGuarantee: "Brak gwarancji zastępstwa",
      freeReplacement: (days: number) =>
        `Bezpłatne zastępstwo w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}`,
      shortestAssignment: (weeks: number) =>
        `Najkrótsze zlecenie: ${formatCount(weeks, "pl")} ${plural("pl", weeks, { one: "tydzień", few: "tygodnie", many: "tygodni", other: "tygodnia" })}`,
      placed: (count: number) => `Pracownicy zatrudnieni w ostatnich 12 miesiącach: ${formatCount(count, "pl")}`,
      placedIn: (countries: string) => `Kraje zatrudnienia: ${countries}`,
      listSeparator: ", ",
    },
  },
  cs: {
    errors: {
      noteTooLong: (max: number) =>
        `Napište nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
      noteCharacters: "Odstraňte zalomení řádků a speciální znaky.",
      placements: (max: number) => `Zadejte celé číslo od 0 do ${formatCount(max, "cs")}.`,
      countries: (max: number) =>
        `Vyberte nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "zemi", few: "země", many: "země", other: "zemí" })}.`,
    },
    lines: {
      noGuarantee: "Bez záruky náhrady",
      freeReplacement: (days: number) =>
        `Bezplatná náhrada do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}`,
      shortestAssignment: (weeks: number) =>
        `Nejkratší přidělení: ${formatCount(weeks, "cs")} ${plural("cs", weeks, { one: "týden", few: "týdny", many: "týdne", other: "týdnů" })}`,
      placed: (count: number) => `Pracovníci umístění za posledních 12 měsíců: ${formatCount(count, "cs")}`,
      placedIn: (countries: string) => `Země umístění: ${countries}`,
      listSeparator: ", ",
    },
  },
  de: {
    errors: {
      noteTooLong: (max: number) => `Schreiben Sie höchstens ${formatCount(max, "de")} Zeichen.`,
      noteCharacters: "Entfernen Sie Zeilenumbrüche und Sonderzeichen.",
      placements: (max: number) => `Geben Sie eine ganze Zahl zwischen 0 und ${formatCount(max, "de")} ein.`,
      countries: (max: number) => `Wählen Sie höchstens ${formatCount(max, "de")} ${plural("de", max, { one: "Land", other: "Länder" })}.`,
    },
    lines: {
      noGuarantee: "Keine Ersatzgarantie",
      freeReplacement: (days: number) =>
        `Kostenloser Ersatz innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })}`,
      shortestAssignment: (weeks: number) =>
        `Kürzester Einsatz: ${formatCount(weeks, "de")} ${plural("de", weeks, { one: "Woche", other: "Wochen" })}`,
      placed: (count: number) =>
        `${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} in den letzten 12 Monaten vermittelt`,
      placedIn: (countries: string) => `Vermittelt nach: ${countries}`,
      listSeparator: ", ",
    },
  },
});
