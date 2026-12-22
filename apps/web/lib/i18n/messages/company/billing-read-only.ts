import { defineMessages } from "@/lib/i18n/messages";

// The notice above the applicants and the vacancies once a subscription has ended. A module of its own because client
// components import READ_ONLY_REASON_ID from the notice's file, which would otherwise carry the billing page's texts.
export const en = {
  ended: "Your subscription has ended. Your past applicants stay readable, and changes to them need an active plan.",
  choosePlan: "Choose a plan",
};

export const billingReadOnlyMessages = await defineMessages(en, {
  lt: () => import("./billing-read-only.lt"),
  ar: () => import("./billing-read-only.ar"),
  pl: () => import("./billing-read-only.pl"),
  cs: () => import("./billing-read-only.cs"),
  de: () => import("./billing-read-only.de"),
});
