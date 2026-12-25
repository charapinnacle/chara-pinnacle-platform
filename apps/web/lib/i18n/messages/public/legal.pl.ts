import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  indexLead: "Aktualna wersja każdego dokumentu z datą publikacji.",
  indexEnglishOnly: "Dokumenty prawne są dostępne tylko w języku angielskim. Wiążąca jest wersja angielska.",
  cityNamesCredit: "Nazwy miast z <link>GeoNames</link>, CC BY 4.0",
  documentEnglishOnly: "Ten dokument jest dostępny tylko w języku angielskim. Wiążąca jest wersja angielska.",
  rankingEnglishOnly: "Ta strona jest dostępna tylko w języku angielskim.",
  versionPublished: (version: number, date: string) => `Wersja ${version} · Opublikowano ${date}`,
  versionDate: (version: number, date: string) => `Wersja ${version} · ${date}`,
  onThisPage: "Na tej stronie",
  whatChanged: "Co się zmieniło:",
  privacyContacts: "Kontakt w sprawie twoich danych",
  changeLog: "Historia zmian",
  olderVersions: "Starsze wersje są dostępne na życzenie.",
} satisfies Translation<typeof en>;
