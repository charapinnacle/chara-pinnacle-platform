import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-moderation.lt";
import ar from "#translations/company/org-moderation.ar";
import pl from "#translations/company/org-moderation.pl";
import cs from "#translations/company/org-moderation.cs";
import de from "#translations/company/org-moderation.de";

// What a partner reads when moderation hid its profile, a response or a requirement, with the statement of reasons.
export const en = {
  hiddenBadge: "Hidden by moderation",
  hiddenOn: (date: string) => `Our moderators hid it on ${date}.`,
  hidden: "Our moderators hid it.",
  statementOfReasons: "Statement of reasons",
  seeDecisions: "See the moderation decisions and their appeals",
  profileHiddenTitle: "Your partner profile is not shown to anyone",
  profileHiddenEffect: "It is not in the partner directories and employers cannot open it. Your team can still edit it.",
  itemHidden: { response: "This response is hidden", requirement: "This requirement is hidden" },
};

export const orgModerationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-moderation.lt"),
  ar: () => import("./org-moderation.ar"),
  pl: () => import("./org-moderation.pl"),
  cs: () => import("./org-moderation.cs"),
  de: () => import("./org-moderation.de"),
});
