import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-suggestions.lt";
import ar from "#translations/network/requirement-suggestions.ar";
import pl from "#translations/network/requirement-suggestions.pl";
import cs from "#translations/network/requirement-suggestions.cs";
import de from "#translations/network/requirement-suggestions.de";

// The suggested partners of a workforce requirement (FR-M3): the criteria in words, the facts of a card, the count and
// the empty state. Outside English the countries and occupations follow a colon, because their nouns change with the case.
export const en = {
  criteria: {
    industry: { met: "Works in your industry", notMet: "Does not list your industry" },
    recruitment_type: {
      met: "Offers the type of recruitment you need",
      notMet: "Does not offer the type of recruitment you need",
    },
    capacity: {
      met: "Current listings cover the number of workers you need for every occupation",
      notMet: "Current listings do not cover the number of workers you need for every occupation",
    },
    available_before_start: {
      met: "Enough workers for every occupation are available by your start date",
      notMet: "Not enough workers for every occupation are available by your start date",
    },
  },
  noSuggestions: {
    none: (countries: string) => `No listed partners serve ${countries} for these occupations yet`,
    recruitment: (countries: string) => `No listed recruitment partners serve ${countries} for these occupations yet`,
    staffing: (countries: string) => `No listed staffing partners serve ${countries} for these occupations yet`,
    both: (countries: string) => `No listed recruitment or staffing partners serve ${countries} for these occupations yet`,
  },
  serves: (countries: string) => `Serves ${countries}`,
  recruits: (occupations: string) => `recruits ${occupations}`,
  supplies: (occupations: string) => `supplies ${occupations}`,
  availableFrom: (available: string, date: string) => `${available} available from ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${available} ${occupation} available from ${date}`,
  noListing: (occupations: string) => `no listing for ${occupations}`,
  separator: ", ",
  coverageSeparator: "; ",
  kinds: {
    staffing: "Staffing company",
    recruitmentAlsoStaffing: "Recruitment company, also offers staffing",
    recruitment: "Recruitment company",
  },
  count: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "partner", other: "partners" })} suggested.`,
  countMore: (count: number) =>
    `${formatCount(count, "en")} ${plural("en", count, { one: "partner", other: "partners" })} suggested. More partners fit; search the directories for the rest.`,
  planDisclosure:
    "Nobody can pay for a higher place. Availability listings, which the capacity and start date criteria use, can be added only within the allowance of a partner's plan.",
  criteriaMet: "Criteria met",
  criteriaNotMet: "Criteria not met",
  criteriaMetBy: (name: string) => `Criteria met by ${name}`,
  criteriaNotMetBy: (name: string) => `Criteria not met by ${name}`,
  availabilityConfirmed: (date: string) => `Availability confirmed <time>${date}</time>`,
  emptyDescription: "Look for partners in the directories, or come back later.",
  recruitmentPartners: "Recruitment Partners",
  staffingPartners: "Staffing Partners",
  suggestedPartners: "Suggested partners",
};

export const requirementSuggestionTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-suggestions.lt"),
  ar: () => import("./requirement-suggestions.ar"),
  pl: () => import("./requirement-suggestions.pl"),
  cs: () => import("./requirement-suggestions.cs"),
  de: () => import("./requirement-suggestions.de"),
});
