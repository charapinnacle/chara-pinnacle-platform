import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  indexLead: "Aktuální verze každého dokumentu s datem zveřejnění.",
  indexEnglishOnly: "Právní dokumenty jsou k dispozici pouze v angličtině. Závazné je anglické znění.",
  documentEnglishOnly: "Tento dokument je k dispozici pouze v angličtině. Závazné je anglické znění.",
  rankingEnglishOnly: "Tato stránka je k dispozici pouze v angličtině.",
  versionPublished: (version: number, date: string) => `Verze ${version} · Zveřejněno ${date}`,
  versionDate: (version: number, date: string) => `Verze ${version} · ${date}`,
  onThisPage: "Na této stránce",
  whatChanged: "Co se změnilo:",
  privacyContacts: "Kontakty pro dotazy k vašim údajům",
  changeLog: "Historie změn",
  olderVersions: "Starší verze jsou k dispozici na vyžádání.",
} satisfies Translation<typeof en>;
