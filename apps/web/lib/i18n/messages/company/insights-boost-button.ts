import { defineMessages, plural } from "@/lib/i18n/messages";

// The button that buys a boost, a Client Component: kept apart from the boost page so it ships only these lines.
export const insightsBoostButtonMessages = defineMessages({
  en: {
    couldNotStart: "Could not start the payment",
    opening: "Opening payment...",
    boostProfile: "Boost profile",
    forDays: (days: number) => `for ${days} ${plural("en", days, { one: "day", other: "days" })}`,
  },
  lt: {
    couldNotStart: "Nepavyko pradėti mokėjimo",
    opening: "Atidaromas mokėjimas...",
    boostProfile: "Iškelti profilį",
    forDays: (days: number) => `${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
  },
  ar: {
    couldNotStart: "تعذّر بدء الدفع",
    opening: "جارٍ فتح صفحة الدفع...",
    boostProfile: "روّج ملفك",
    forDays: (days: number) =>
      `لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
  },
  pl: {
    couldNotStart: "Nie udało się rozpocząć płatności",
    opening: "Otwieranie płatności...",
    boostProfile: "Wyróżnij profil",
    forDays: (days: number) => `na ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
  },
  cs: {
    couldNotStart: "Platbu se nepodařilo zahájit",
    opening: "Otevírá se platba...",
    boostProfile: "Zvýraznit profil",
    forDays: (days: number) => `na ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
  },
  de: {
    couldNotStart: "Die Zahlung konnte nicht gestartet werden",
    opening: "Zahlung wird geöffnet...",
    boostProfile: "Profil hervorheben",
    forDays: (days: number) => `für ${days} ${plural("de", days, { one: "Tag", other: "Tage" })}`,
  },
});
