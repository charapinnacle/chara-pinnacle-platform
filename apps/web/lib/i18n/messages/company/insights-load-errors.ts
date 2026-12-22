import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of analytics, boosts and CHARA Match, which are Client Components: kept apart so they
// ship only these lines.
export const en = {
  analytics: "Your analytics could not be loaded",
  boosts: "The boosts could not be loaded",
  matches: "The matches could not be loaded",
};

export const insightsLoadErrorMessages = await defineMessages(en, {
  lt: () => import("./insights-load-errors.lt"),
  ar: () => import("./insights-load-errors.ar"),
  pl: () => import("./insights-load-errors.pl"),
  cs: () => import("./insights-load-errors.cs"),
  de: () => import("./insights-load-errors.de"),
});
