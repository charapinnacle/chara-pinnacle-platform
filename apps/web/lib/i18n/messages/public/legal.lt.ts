import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  indexLead: "Dabartinė kiekvieno dokumento versija su paskelbimo data.",
  indexEnglishOnly: "Teisiniai dokumentai pateikiami tik anglų kalba. Privalomas yra tekstas anglų kalba.",
  cityNamesCredit: "Miestų pavadinimai iš <link>GeoNames</link>, CC BY 4.0",
  documentEnglishOnly: "Šis dokumentas pateikiamas tik anglų kalba. Privalomas yra tekstas anglų kalba.",
  rankingEnglishOnly: "Šis puslapis pateikiamas tik anglų kalba.",
  versionPublished: (version: number, date: string) => `Versija ${version} · Paskelbta ${date}`,
  versionDate: (version: number, date: string) => `Versija ${version} · ${date}`,
  onThisPage: "Šiame puslapyje",
  whatChanged: "Kas pasikeitė:",
  privacyContacts: "Kontaktai klausimams dėl jūsų duomenų",
  changeLog: "Pakeitimų istorija",
  olderVersions: "Ankstesnes versijas galima gauti paprašius.",
} satisfies Translation<typeof en>;
