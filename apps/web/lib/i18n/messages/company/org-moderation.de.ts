import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-moderation";

export default {
  hiddenBadge: "Durch Moderation ausgeblendet",
  hiddenOn: (date: string) => `Unser Moderationsteam hat es am ${date} ausgeblendet.`,
  hidden: "Unser Moderationsteam hat es ausgeblendet.",
  statementOfReasons: "Begründung",
  seeDecisions: "Moderationsentscheidungen und Einsprüche ansehen",
  profileHiddenTitle: "Ihr Partnerprofil wird niemandem angezeigt",
  profileHiddenEffect: "Es steht nicht in den Partnerverzeichnissen und Arbeitgeber können es nicht öffnen. Ihr Team kann es weiterhin bearbeiten.",
  itemHidden: { response: "Dieses Angebot ist ausgeblendet", requirement: "Dieser Bedarf ist ausgeblendet" },
} satisfies Translation<typeof en>;
