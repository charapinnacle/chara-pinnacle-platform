import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/partner-profile-moderation.lt";
import ar from "#translations/admin/partner-profile-moderation.ar";
import pl from "#translations/admin/partner-profile-moderation.pl";
import cs from "#translations/admin/partner-profile-moderation.cs";
import de from "#translations/admin/partner-profile-moderation.de";

// The form that hides a partner profile, or shows it again, on staff's own finding (FR-S1).
export const en = {
  statementOfReasons: "Statement of reasons",
  hideHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The owner and administrators are sent it with the appeal route.`,
  showHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The owner and administrators are sent it.`,
  hide: "Hide partner profile",
  show: "Show partner profile again",
  hidden: "The partner profile is hidden",
  shown: "The partner profile is shown again",
  failure: "The decision was not saved",
};

export const partnerProfileModerationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner-profile-moderation.lt"),
  ar: () => import("./partner-profile-moderation.ar"),
  pl: () => import("./partner-profile-moderation.pl"),
  cs: () => import("./partner-profile-moderation.cs"),
  de: () => import("./partner-profile-moderation.de"),
});
