import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/insights-load-errors.lt";
import ar from "#translations/company/insights-load-errors.ar";
import pl from "#translations/company/insights-load-errors.pl";
import cs from "#translations/company/insights-load-errors.cs";
import de from "#translations/company/insights-load-errors.de";

// The titles of the error pages of analytics, boosts and CHARA Match, which are Client Components: kept apart so they
// ship only these lines.
export const en = {
  analytics: "Your analytics could not be loaded",
  boosts: "The boosts could not be loaded",
  matches: "The matches could not be loaded",
};

export const insightsLoadErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./insights-load-errors.lt"),
  ar: () => import("./insights-load-errors.ar"),
  pl: () => import("./insights-load-errors.pl"),
  cs: () => import("./insights-load-errors.cs"),
  de: () => import("./insights-load-errors.de"),
});
