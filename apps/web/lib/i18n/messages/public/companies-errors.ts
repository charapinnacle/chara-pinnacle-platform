import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/companies-errors.lt";
import ar from "#translations/public/companies-errors.ar";
import pl from "#translations/public/companies-errors.pl";
import cs from "#translations/public/companies-errors.cs";
import de from "#translations/public/companies-errors.de";

// The titles of the error pages of Find companies and of a company page: small, because each error page ships to the
// browser with every language.
export const en = { pageNotLoaded: "The page could not be loaded", companyPageNotLoaded: "The company page could not be loaded" };

export const companyErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./companies-errors.lt"),
  ar: () => import("./companies-errors.ar"),
  pl: () => import("./companies-errors.pl"),
  cs: () => import("./companies-errors.cs"),
  de: () => import("./companies-errors.de"),
});
