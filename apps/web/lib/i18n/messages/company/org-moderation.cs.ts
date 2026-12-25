import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-moderation";

export default {
  hiddenBadge: "Skryto moderováním",
  hiddenOn: (date: string) => `Naši moderátoři to skryli ${date}.`,
  hidden: "Naši moderátoři to skryli.",
  statementOfReasons: "Odůvodnění",
  seeDecisions: "Zobrazit rozhodnutí moderátorů a odvolání proti nim",
  profileHiddenTitle: "Váš partnerský profil se nikomu nezobrazuje",
  profileHiddenEffect: "Není v adresářích partnerů a zaměstnavatelé ho nemohou otevřít. Váš tým ho může dál upravovat.",
  itemHidden: { response: "Tato nabídka je skrytá", requirement: "Tento požadavek je skrytý" },
} satisfies Translation<typeof en>;
