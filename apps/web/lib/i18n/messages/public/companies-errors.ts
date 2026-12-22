import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of Find companies and of a company page: small, because each error page ships to the
// browser with every language.
export const companyErrorMessages = defineMessages({
  en: { pageNotLoaded: "The page could not be loaded", companyPageNotLoaded: "The company page could not be loaded" },
  lt: { pageNotLoaded: "Puslapio nepavyko įkelti", companyPageNotLoaded: "Įmonės puslapio nepavyko įkelti" },
  ar: { pageNotLoaded: "تعذّر تحميل الصفحة", companyPageNotLoaded: "تعذّر تحميل صفحة الشركة" },
  pl: { pageNotLoaded: "Nie udało się wczytać strony", companyPageNotLoaded: "Nie udało się wczytać strony firmy" },
  cs: { pageNotLoaded: "Stránku se nepodařilo načíst", companyPageNotLoaded: "Stránku společnosti se nepodařilo načíst" },
  de: { pageNotLoaded: "Die Seite konnte nicht geladen werden", companyPageNotLoaded: "Die Unternehmensseite konnte nicht geladen werden" },
});
