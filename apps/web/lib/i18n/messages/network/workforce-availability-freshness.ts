import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The lines other pages share about an availability listing: when it was last confirmed and what to do, how many workers
// it offers, and the warning before a profile change deletes listings. A date parameter is already formatted.
export const workforceAvailabilityFreshnessMessages = defineMessages({
  en: {
    confirmedToday: "Confirmed today.",
    confirmedYesterday: (date: string) => `Confirmed yesterday, on ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `Confirmed ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} ago, on ${date}.`,
    hiddenFromSearch: "Hidden from search",
    confirmToShowAgain: "Confirm to show it again.",
    confirmWithin: (days: number) => `Confirm within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} to stay visible.`,
    availableNow: (available: string, monthly: string) => `${available} available now, ${monthly} per month`,
    availableFrom: (available: string, date: string, monthly: string) => `${available} available from ${date}, ${monthly} per month`,
    removalWarning: (names: string, total: number) =>
      `Removing ${names} also deletes ${formatCount(total, "en")} availability ${plural("en", total, { one: "listing", other: "listings" })}.`,
  },
  lt: {
    confirmedToday: "Patvirtinta šiandien.",
    confirmedYesterday: (date: string) => `Patvirtinta vakar, ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `Patvirtinta prieš ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}, ${date}.`,
    hiddenFromSearch: "Paslėptas paieškoje",
    confirmToShowAgain: "Patvirtinkite, kad skelbimas vėl būtų rodomas.",
    confirmWithin: (days: number) =>
      `Patvirtinkite per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}, kad skelbimas liktų matomas.`,
    availableNow: (available: string, monthly: string) => `Prieinama dabar: ${available}, per mėnesį: ${monthly}`,
    availableFrom: (available: string, date: string, monthly: string) => `Prieinama nuo ${date}: ${available}, per mėnesį: ${monthly}`,
    removalWarning: (names: string, total: number) => `Šalinama: ${names}. Kartu bus ištrinti prieinamumo skelbimai (${formatCount(total, "lt")}).`,
  },
  ar: {
    confirmedToday: "تم التأكيد اليوم.",
    confirmedYesterday: (date: string) => `تم التأكيد أمس، في ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `تم التأكيد قبل ${plural("ar", days, {
        zero: `${formatCount(days, "ar")} يوم`,
        one: "يوم واحد",
        two: "يومين",
        few: `${formatCount(days, "ar")} أيام`,
        many: `${formatCount(days, "ar")} يومًا`,
        other: `${formatCount(days, "ar")} يوم`,
      })}، في ${date}.`,
    hiddenFromSearch: "مخفي من البحث",
    confirmToShowAgain: "أكّد الإعلان لإظهاره مجددًا.",
    confirmWithin: (days: number) =>
      `أكّد الإعلان خلال ${plural("ar", days, {
        zero: `${formatCount(days, "ar")} يوم`,
        one: "يوم واحد",
        two: "يومين",
        few: `${formatCount(days, "ar")} أيام`,
        many: `${formatCount(days, "ar")} يومًا`,
        other: `${formatCount(days, "ar")} يوم`,
      })} ليبقى ظاهرًا.`,
    availableNow: (available: string, monthly: string) => `${available} متاح الآن، و${monthly} شهريًا`,
    availableFrom: (available: string, date: string, monthly: string) => `${available} متاح اعتبارًا من ${date}، و${monthly} شهريًا`,
    removalWarning: (names: string, total: number) =>
      `ستؤدي إزالة ${names} أيضًا إلى حذف إعلانات التوفر المرتبطة بها (${formatCount(total, "ar")}).`,
  },
  pl: {
    confirmedToday: "Potwierdzono dzisiaj.",
    confirmedYesterday: (date: string) => `Potwierdzono wczoraj, ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `Potwierdzono ${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} temu, ${date}.`,
    hiddenFromSearch: "Ukryte w wyszukiwaniu",
    confirmToShowAgain: "Potwierdź, aby wpis znów był widoczny.",
    confirmWithin: (days: number) =>
      `Potwierdź w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}, aby wpis pozostał widoczny.`,
    availableNow: (available: string, monthly: string) => `Dostępni teraz: ${available}, miesięcznie: ${monthly}`,
    availableFrom: (available: string, date: string, monthly: string) => `Dostępni od ${date}: ${available}, miesięcznie: ${monthly}`,
    removalWarning: (names: string, total: number) => `Usuwasz: ${names}. Zostaną też usunięte wpisy o dostępności (${formatCount(total, "pl")}).`,
  },
  cs: {
    confirmedToday: "Potvrzeno dnes.",
    confirmedYesterday: (date: string) => `Potvrzeno včera, ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `Potvrzeno před ${formatCount(days, "cs")} ${plural("cs", days, { one: "dnem", few: "dny", many: "dne", other: "dny" })}, ${date}.`,
    hiddenFromSearch: "Skryto ve vyhledávání",
    confirmToShowAgain: "Potvrďte, aby se záznam znovu zobrazoval.",
    confirmWithin: (days: number) =>
      `Potvrďte do ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}, aby záznam zůstal viditelný.`,
    availableNow: (available: string, monthly: string) => `K dispozici nyní: ${available}, měsíčně: ${monthly}`,
    availableFrom: (available: string, date: string, monthly: string) => `K dispozici od ${date}: ${available}, měsíčně: ${monthly}`,
    removalWarning: (names: string, total: number) => `Odebíráte: ${names}. Odstraní se tím i záznamy o dostupnosti (${formatCount(total, "cs")}).`,
  },
  de: {
    confirmedToday: "Heute bestätigt.",
    confirmedYesterday: (date: string) => `Gestern bestätigt, am ${date}.`,
    confirmedDaysAgo: (days: number, date: string) =>
      `Vor ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} bestätigt, am ${date}.`,
    hiddenFromSearch: "In der Suche ausgeblendet",
    confirmToShowAgain: "Bestätigen Sie den Eintrag, um ihn wieder anzuzeigen.",
    confirmWithin: (days: number) =>
      `Bestätigen Sie den Eintrag innerhalb von ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })}, damit er sichtbar bleibt.`,
    availableNow: (available: string, monthly: string) => `${available} sofort verfügbar, ${monthly} pro Monat`,
    availableFrom: (available: string, date: string, monthly: string) => `${available} verfügbar ab ${date}, ${monthly} pro Monat`,
    removalWarning: (names: string, total: number) =>
      `Entfernt werden: ${names}. Dabei werden auch ${formatCount(total, "de")} ${plural("de", total, { one: "Verfügbarkeitseintrag", other: "Verfügbarkeitseinträge" })} gelöscht.`,
  },
});
