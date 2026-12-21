import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of Find Workers, Find Employers and the public Find Workers and Request Workers pages.
export const findWorkersErrorMessages = defineMessages({
  en: {
    workers: "The workers could not be loaded",
    employers: "The employers could not be loaded",
    page: "The page could not be loaded",
  },
  lt: {
    workers: "Darbuotojų įkelti nepavyko",
    employers: "Darbdavių įkelti nepavyko",
    page: "Puslapio įkelti nepavyko",
  },
  ar: {
    workers: "تعذّر تحميل العمال",
    employers: "تعذّر تحميل أصحاب العمل",
    page: "تعذّر تحميل الصفحة",
  },
  pl: {
    workers: "Nie udało się wczytać pracowników",
    employers: "Nie udało się wczytać pracodawców",
    page: "Nie udało się wczytać strony",
  },
  cs: {
    workers: "Pracovníky se nepodařilo načíst",
    employers: "Zaměstnavatele se nepodařilo načíst",
    page: "Stránku se nepodařilo načíst",
  },
  de: {
    workers: "Die Arbeitskräfte konnten nicht geladen werden",
    employers: "Die Arbeitgeber konnten nicht geladen werden",
    page: "Die Seite konnte nicht geladen werden",
  },
});
