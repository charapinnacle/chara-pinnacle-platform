import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-moderation";

export default {
  hiddenBadge: "Ukryte przez moderację",
  hiddenOn: (date: string) => `Nasi moderatorzy ukryli to ${date}.`,
  hidden: "Nasi moderatorzy ukryli to.",
  statementOfReasons: "Uzasadnienie",
  seeDecisions: "Zobacz decyzje moderacyjne i odwołania od nich",
  profileHiddenTitle: "Twój profil partnera nie jest nikomu wyświetlany",
  profileHiddenEffect: "Nie ma go w katalogach partnerów, a pracodawcy nie mogą go otworzyć. Twój zespół nadal może go edytować.",
  itemHidden: { response: "Ta odpowiedź jest ukryta", requirement: "To zapotrzebowanie jest ukryte" },
} satisfies Translation<typeof en>;
