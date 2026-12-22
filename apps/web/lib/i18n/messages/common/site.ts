import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/common/site.lt";
import ar from "#translations/common/site.ar";
import pl from "#translations/common/site.pl";
import cs from "#translations/common/site.cs";
import de from "#translations/common/site.de";

// The frame of every page: the description of the site, the skip link, the credits of the footer, the language switcher
// and the pages that replace a page that failed or does not exist.
export const en = {
  description: `${BRAND_NAME} connects workers, employers, recruitment companies and staffing companies.`,
  skipToContent: "Skip to main content",
  cityNamesCredit: "City names from <link>GeoNames</link>, CC BY 4.0",
  language: "Language",
  somethingWentWrong: "Something went wrong",
  pageNotLoaded: "This page could not be loaded",
  pageNotFound: "Page not found",
  backToHome: "Back to the home page",
  goToHome: "Go to the home page",
  nothingChanged: "Nothing was changed. Try again in a moment.",
  tryAgain: "Try again",
  checkConnection: "Check your connection and try again.",
  notification: "Notification",
  dismissNotification: "Dismiss notification",
  loading: "Loading",
};

export const siteMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./site.lt"),
  ar: () => import("./site.ar"),
  pl: () => import("./site.pl"),
  cs: () => import("./site.cs"),
  de: () => import("./site.de"),
});
