import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-profile-moderation";

export default {
  statementOfReasons: "Motyvai",
  hideHint: (counter: string) =>
    `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Šis tekstas išsiunčiamas savininkui ir administratoriams kartu su informacija, kaip pateikti apskundimą.`,
  showHint: (counter: string) => `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Šis tekstas išsiunčiamas savininkui ir administratoriams.`,
  hide: "Paslėpti partnerio profilį",
  show: "Vėl rodyti partnerio profilį",
  hidden: "Partnerio profilis paslėptas",
  shown: "Partnerio profilis vėl rodomas",
  failure: "Sprendimas neišsaugotas",
} satisfies Translation<typeof en>;
