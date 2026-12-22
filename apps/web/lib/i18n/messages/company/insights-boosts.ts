import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/insights-boosts.lt";
import ar from "#translations/company/insights-boosts.ar";
import pl from "#translations/company/insights-boosts.pl";
import cs from "#translations/company/insights-boosts.cs";
import de from "#translations/company/insights-boosts.de";

// The boost page of a partner, the boosted rail of the directories and the refusals of a boost payment. The rail and the
// ranking page say the same thing about paid placement (DSA article 26), so both read railNote and rankingBoostCopy here.
export const en = {
  title: "Boost profile",
  currentBoost: "Current boost",
  boostedUntil: (date: string) => `Your profile is boosted until <time>${date}</time>.`,
  paidUntil: (date: string) => `Your boost is paid and runs until <time>${date}</time>.`,
  notBoosted: "Your profile is not boosted.",
  howItShows:
    "A boosted profile is shown, labelled Boosted, in a separate area above the results of your directory whenever it matches every filter of the search, at most three companies at a time. Paying never changes the order of the results. <link>How results are ranked</link>",
  boosts: "Boosts",
  paymentsLater: "Boosts can be bought once payments are set up.",
  membersCannotBuy: "Only the owner and the admins of your company can buy a boost.",
  startsAfterCurrent: "A boost you buy now starts when the current one ends.",
  days: (days: number) => plural("en", days, { one: `${days} day`, other: `${days} days` }),
  priceLine: (price: string, days: number) => `${price} for ${days} ${plural("en", days, { one: "day", other: "days" })}, excl. VAT`,
  vatNote: "VAT is added at checkout. A boost is a one-time payment: it does not renew and does not change your plan.",
  boostedLabel: "Boosted",
  boostedCompanies: "Boosted companies",
  railNote:
    "Paid placement. Boosted companies that match your search appear here, apart from the results; paying never changes the order of the results.",
  rankingBoostCopy:
    'A recruitment or staffing company can pay for a boost of its profile. Up to three boosted companies that match every filter of your search are shown in a separate area above the results, each labelled "Boosted"; when more match, they take turns every hour. A boost never changes the order of the results or whether a company appears in them.',
  basedIn: (country: string) => `Based in ${country}`,
  marketsServed: (countries: string) => `Markets served: ${countries}`,
  recruitsFor: (countries: string) => `Recruits for ${countries}`,
  staffingTypes: (types: string) => `Staffing types: ${types}`,
  occupations: (names: string) => `Occupations: ${names}`,
  failure: "We could not start the payment. Nothing was charged. Try again.",
  refusals: {
    notListed: "Your company can buy a boost once its profile is listed.",
    boostsOff: "Boosts cannot be bought at the moment.",
    notSoldOnline: "This boost cannot be bought online. Reload the page to see the boosts on sale.",
    otherType: "This boost is for another type of company.",
    suspended: "This organisation is suspended, so it cannot buy a boost.",
  },
};

export const insightsBoostMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./insights-boosts.lt"),
  ar: () => import("./insights-boosts.ar"),
  pl: () => import("./insights-boosts.pl"),
  cs: () => import("./insights-boosts.cs"),
  de: () => import("./insights-boosts.de"),
});
