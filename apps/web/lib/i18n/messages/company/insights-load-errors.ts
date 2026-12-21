import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of analytics, boosts and CHARA Match, which are Client Components: kept apart so they
// ship only these lines.
export const insightsLoadErrorMessages = defineMessages({
  en: {
    analytics: "Your analytics could not be loaded",
    boosts: "The boosts could not be loaded",
    matches: "The matches could not be loaded",
  },
  lt: {
    analytics: "Nepavyko įkelti jūsų analitikos",
    boosts: "Nepavyko įkelti iškėlimų",
    matches: "Nepavyko įkelti atitikmenų",
  },
  ar: {
    analytics: "تعذّر تحميل تحليلاتك",
    boosts: "تعذّر تحميل الترويجات",
    matches: "تعذّر تحميل التطابقات",
  },
  pl: {
    analytics: "Nie udało się wczytać twojej analityki",
    boosts: "Nie udało się wczytać wyróżnień",
    matches: "Nie udało się wczytać dopasowań",
  },
  cs: {
    analytics: "Vaši analytiku se nepodařilo načíst",
    boosts: "Zvýraznění se nepodařilo načíst",
    matches: "Shody se nepodařilo načíst",
  },
  de: {
    analytics: "Ihre Analysen konnten nicht geladen werden",
    boosts: "Die Hervorhebungen konnten nicht geladen werden",
    matches: "Die Treffer konnten nicht geladen werden",
  },
});
