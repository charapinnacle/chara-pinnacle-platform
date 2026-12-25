import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  indexLead: "Die aktuelle Fassung jedes Dokuments mit dem Datum der Veröffentlichung.",
  indexEnglishOnly: "Die rechtlichen Dokumente sind nur auf Englisch verfügbar. Maßgeblich ist der englische Text.",
  cityNamesCredit: "Städtenamen von <link>GeoNames</link>, CC BY 4.0",
  documentEnglishOnly: "Dieses Dokument ist nur auf Englisch verfügbar. Maßgeblich ist der englische Text.",
  rankingEnglishOnly: "Diese Seite ist nur auf Englisch verfügbar.",
  versionPublished: (version: number, date: string) => `Version ${version} · Veröffentlicht am ${date}`,
  versionDate: (version: number, date: string) => `Version ${version} · ${date}`,
  onThisPage: "Auf dieser Seite",
  whatChanged: "Was sich geändert hat:",
  privacyContacts: "Kontakte für Fragen zu Ihren Daten",
  changeLog: "Änderungsverlauf",
  olderVersions: "Ältere Fassungen sind auf Anfrage erhältlich.",
} satisfies Translation<typeof en>;
