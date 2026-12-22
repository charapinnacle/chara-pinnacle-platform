import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error boundaries, which are client components and so take only these.
export const requirementErrorTexts = defineMessages({
  en: {
    list: "The workforce requirements could not be loaded",
    partners: "The partner suggestions could not be loaded",
  },
  lt: {
    list: "Nepavyko įkelti darbo jėgos poreikių",
    partners: "Nepavyko įkelti pasiūlytų partnerių",
  },
  ar: {
    list: "تعذّر تحميل طلبات احتياج العمالة",
    partners: "تعذّر تحميل الشركاء المقترحين",
  },
  pl: {
    list: "Nie udało się wczytać zapotrzebowań kadrowych",
    partners: "Nie udało się wczytać sugerowanych partnerów",
  },
  cs: {
    list: "Požadavky na pracovní sílu se nepodařilo načíst",
    partners: "Navržené partnery se nepodařilo načíst",
  },
  de: {
    list: "Die Personalbedarfe konnten nicht geladen werden",
    partners: "Die Partnervorschläge konnten nicht geladen werden",
  },
});
