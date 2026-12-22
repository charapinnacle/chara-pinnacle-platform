import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/connections-details.lt";
import ar from "#translations/network/connections-details.ar";
import pl from "#translations/network/connections-details.pl";
import cs from "#translations/network/connections-details.cs";
import de from "#translations/network/connections-details.de";

// The lines of a saved partner or a followed company, and the follower count of a company. A country stands alone after a
// label in the languages whose nouns change with the case.
export const en = {
  typeBasedIn: (type: string, country: string) => `${type}, based in ${country}`,
  serves: (countries: string) => `Serves ${countries}`,
  listSeparator: ", ",
  followNews: {
    employer: "You hear about its new vacancies, at most once a day.",
    partner: "Its profile stays at hand here.",
  },
  followers: (count: number) => `Followers: ${formatCount(count, "en")}`,
  followersFewerThan: (count: number) => `Followers: fewer than ${formatCount(count, "en")}`,
};

export const connectionDetailsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./connections-details.lt"),
  ar: () => import("./connections-details.ar"),
  pl: () => import("./connections-details.pl"),
  cs: () => import("./connections-details.cs"),
  de: () => import("./connections-details.de"),
});
