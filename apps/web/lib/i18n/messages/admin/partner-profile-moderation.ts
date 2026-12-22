import { defineMessages } from "@/lib/i18n/messages";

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

export const partnerProfileModerationMessages = await defineMessages(en, {
  lt: () => import("./partner-profile-moderation.lt"),
  ar: () => import("./partner-profile-moderation.ar"),
  pl: () => import("./partner-profile-moderation.pl"),
  cs: () => import("./partner-profile-moderation.cs"),
  de: () => import("./partner-profile-moderation.de"),
});
