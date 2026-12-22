import { defineMessages } from "@/lib/i18n/messages";

// The switch of the public company page on the company profile.
export const en = {
  failed: "The company page was not changed",
  live: "Your company page is live",
  view: "View your company page",
  off: "Your company page is off",
  offDescription: "Vacancy pages show your company name without a link.",
  publicPage: "Public company page",
  confirmTitle: "Turn on your public company page?",
  turnOffAnyTime: "You can turn it off at any time; the page then disappears at once.",
  cancel: "Cancel",
  turnOn: "Turn on",
};

export const orgCompanyPageMessages = await defineMessages(en, {
  lt: () => import("./org-company-page.lt"),
  ar: () => import("./org-company-page.ar"),
  pl: () => import("./org-company-page.pl"),
  cs: () => import("./org-company-page.cs"),
  de: () => import("./org-company-page.de"),
});
