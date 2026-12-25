import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-workforce.lt";
import ar from "#translations/company/org-workforce.ar";
import pl from "#translations/company/org-workforce.pl";
import cs from "#translations/company/org-workforce.cs";
import de from "#translations/company/org-workforce.de";

// The section cards and tabs of the workforce profile, and the confirm of an availability listing.
export const en = {
  optional: "Optional",
  sectionsLabel: "Sections of the workforce profile",
  statusSr: { done: ", done", todo: ", needs your attention", optional: ", optional" },
  couldNotConfirm: "Could not confirm the listing",
  confirmed: (name: string) => `Listing confirmed: ${name}`,
  confirm: "Confirm",
};

export const orgWorkforceMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-workforce.lt"),
  ar: () => import("./org-workforce.ar"),
  pl: () => import("./org-workforce.pl"),
  cs: () => import("./org-workforce.cs"),
  de: () => import("./org-workforce.de"),
});
