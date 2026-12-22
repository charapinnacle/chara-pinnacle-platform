import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-profile-moderation";

export default {
  statementOfReasons: "Odůvodnění",
  hideHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Vlastník a správci ho obdrží spolu s informací o možnosti odvolání.`,
  showHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Vlastník a správci ho obdrží.`,
  hide: "Skrýt profil partnera",
  show: "Znovu zobrazit profil partnera",
  hidden: "Profil partnera je skrytý",
  shown: "Profil partnera se znovu zobrazuje",
  failure: "Rozhodnutí se neuložilo",
} satisfies Translation<typeof en>;
