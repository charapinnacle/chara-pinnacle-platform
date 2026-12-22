import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-read-only.lt";
import ar from "#translations/company/billing-read-only.ar";
import pl from "#translations/company/billing-read-only.pl";
import cs from "#translations/company/billing-read-only.cs";
import de from "#translations/company/billing-read-only.de";

// The notice above the applicants and the vacancies once a subscription has ended. A module of its own because client
// components import READ_ONLY_REASON_ID from the notice's file, which would otherwise carry the billing page's texts.
export const en = {
  ended: "Your subscription has ended. Your past applicants stay readable, and changes to them need an active plan.",
  choosePlan: "Choose a plan",
};

export const billingReadOnlyMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-read-only.lt"),
  ar: () => import("./billing-read-only.ar"),
  pl: () => import("./billing-read-only.pl"),
  cs: () => import("./billing-read-only.cs"),
  de: () => import("./billing-read-only.de"),
});
