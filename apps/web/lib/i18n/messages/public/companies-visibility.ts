import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/companies-visibility.lt";
import ar from "#translations/public/companies-visibility.ar";
import pl from "#translations/public/companies-visibility.pl";
import cs from "#translations/public/companies-visibility.cs";
import de from "#translations/public/companies-visibility.de";

// What the visibility switch of the company page says it does (FR-K5 AC9); the switch is a Client Component, so the text
// has a module of its own.
export const en = { description: "Shows your company details, open vacancies and named job orders to everyone. Anonymous job orders are never shown." };

export const companyVisibilityMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./companies-visibility.lt"),
  ar: () => import("./companies-visibility.ar"),
  pl: () => import("./companies-visibility.pl"),
  cs: () => import("./companies-visibility.cs"),
  de: () => import("./companies-visibility.de"),
});
