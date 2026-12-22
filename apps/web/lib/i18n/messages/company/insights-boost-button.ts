import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/insights-boost-button.lt";
import ar from "#translations/company/insights-boost-button.ar";
import pl from "#translations/company/insights-boost-button.pl";
import cs from "#translations/company/insights-boost-button.cs";
import de from "#translations/company/insights-boost-button.de";

// The button that buys a boost, a Client Component: kept apart from the boost page so it ships only these lines.
export const en = {
  couldNotStart: "Could not start the payment",
  opening: "Opening payment...",
  boostProfile: "Boost profile",
  forDays: (days: number) => `for ${days} ${plural("en", days, { one: "day", other: "days" })}`,
};

export const insightsBoostButtonMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./insights-boost-button.lt"),
  ar: () => import("./insights-boost-button.ar"),
  pl: () => import("./insights-boost-button.pl"),
  cs: () => import("./insights-boost-button.cs"),
  de: () => import("./insights-boost-button.de"),
});
