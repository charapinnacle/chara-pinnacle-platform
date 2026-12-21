import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of Find jobs and of a public vacancy.
export const jobErrorMessages = defineMessages({
  en: { vacanciesNotLoaded: "The vacancies could not be loaded", vacancyNotLoaded: "The vacancy could not be loaded" },
  lt: { vacanciesNotLoaded: "Nepavyko įkelti darbo skelbimų", vacancyNotLoaded: "Nepavyko įkelti darbo skelbimo" },
  ar: { vacanciesNotLoaded: "تعذّر تحميل الوظائف", vacancyNotLoaded: "تعذّر تحميل الوظيفة" },
  pl: { vacanciesNotLoaded: "Nie udało się wczytać ofert pracy", vacancyNotLoaded: "Nie udało się wczytać oferty pracy" },
  cs: { vacanciesNotLoaded: "Nabídky práce se nepodařilo načíst", vacancyNotLoaded: "Nabídku práce se nepodařilo načíst" },
  de: { vacanciesNotLoaded: "Die Stellen konnten nicht geladen werden", vacancyNotLoaded: "Die Stelle konnte nicht geladen werden" },
});
