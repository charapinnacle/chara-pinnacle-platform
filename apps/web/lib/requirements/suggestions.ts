import type { Database } from "@chara-pinnacle/db-types";
import { countryName } from "@/lib/corridors/presentation";
import { countryInSentence, formatDate } from "@/lib/i18n/format";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { requirementSuggestionTexts } from "@/lib/i18n/messages/network/requirement-suggestions";

type Enums = Database["public"]["Enums"];

// The ranking criteria of public.suggest_partners, in the order it names them (FR-M3 AC4, AC5).
export const suggestionCriteria = ["industry", "recruitment_type", "capacity", "available_before_start"] as const;
export type SuggestionCriterion = (typeof suggestionCriteria)[number];

type Named = { code: string; name: string };

// A requested occupation the partner lists, with its quantity and the facts of the partner's fresh listings of it: the
// workers summed over its source countries, the latest available-from and confirmation among them; null without one.
export type OccupationCoverage = Named & {
  quantity: number;
  available: string | null;
  availableFrom: string | null;
  confirmedAt: string | null;
};

export type Suggestion = {
  organizationId: string;
  slug: string;
  displayName: string;
  organizationType: Enums["organization_type"];
  alsoOffersStaffing: boolean;
  criteriaMet: SuggestionCriterion[];
  criteriaNotMet: SuggestionCriterion[];
  servedDestinations: Named[];
  matchingOccupations: OccupationCoverage[];
};

// Partners are suggested for a requirement that needs them and is not final; a draft gets a preview (suggest_partners).
export function canSuggestPartners(status: Enums["requirement_status"], need: Enums["partner_need"]): boolean {
  return need !== "none" && status !== "closed" && status !== "filled";
}

// Each criterion in words, met and not met (FR-M3 AC7). No word of verification, matching, scoring or plans [d1.1].
export function criterionTexts(lang: Locale): Record<SuggestionCriterion, { met: string; notMet: string }> {
  return requirementSuggestionTexts(lang).criteria;
}

function listFormat(lang: Locale, type: "conjunction" | "disjunction" = "conjunction"): Intl.ListFormat {
  return new Intl.ListFormat(intlLocale(lang), { type });
}

function countryNames(countries: readonly Named[], lang: Locale): string[] {
  return countries.map(({ code, name }) => (lang === "en" ? countryInSentence(code, name) : countryName(code, name, lang)));
}

// The destination countries of a requirement in a sentence: "Germany or the Netherlands". The languages that list them
// after a colon join them with "and".
export function destinationsText(countries: readonly Named[], lang: Locale): string {
  return listFormat(lang, lang === "en" || lang === "ar" ? "disjunction" : "conjunction").format(countryNames(countries, lang));
}

// What no suggestion means: no listed partner of the types the requirement asks for serves it for its occupations.
export function noSuggestionsText(need: Enums["partner_need"], countries: readonly Named[], lang: Locale): string {
  return requirementSuggestionTexts(lang).noSuggestions[need](destinationsText(countries, lang));
}

// The facts of the listings (FR-M3 AC7, AC8; decided, user delegated): one occupation reads "120 available from 1
// February 2027"; several name each occupation with workers and those without a listing.
function coverageText(occupations: readonly OccupationCoverage[], lang: Locale): string | null {
  const t = requirementSuggestionTexts(lang);
  const listed = occupations.flatMap(({ name, available, availableFrom }) =>
    available !== null && availableFrom !== null ? [{ name, available, availableFrom }] : [],
  );
  if (listed.length === 0) return null;
  const several = occupations.length > 1;
  const counted = listed.map((item) =>
    several
      ? t.occupationAvailableFrom(item.available, item.name, formatDate(item.availableFrom, lang))
      : t.availableFrom(item.available, formatDate(item.availableFrom, lang)),
  );
  const missing = occupations.filter(({ available }) => available === null).map(({ name }) => name);
  return [...counted, ...(missing.length > 0 ? [t.noListing(listFormat(lang).format(missing))] : [])].join(t.coverageSeparator);
}

// The latest confirmation among the partner's fresh listings of the requested occupations, null without one.
export function latestConfirmation(suggestion: Suggestion): string | null {
  const dates = suggestion.matchingOccupations.flatMap(({ confirmedAt }) => (confirmedAt ? [confirmedAt] : []));
  return dates.length === 0 ? null : dates.reduce((a, b) => (new Date(a) > new Date(b) ? a : b));
}

// The sentence of a card from the facts of the row (FR-M3 AC7, AC8): the destinations served, the requested occupations
// listed and, only when the partner has current listings, their workers and dates.
export function suggestionSentence(suggestion: Suggestion, lang: Locale): string {
  const t = requirementSuggestionTexts(lang);
  const parts: string[] = [];
  if (suggestion.servedDestinations.length > 0) {
    parts.push(t.serves(listFormat(lang).format(countryNames(suggestion.servedDestinations, lang))));
  }
  if (suggestion.matchingOccupations.length > 0) {
    const occupations = listFormat(lang).format(suggestion.matchingOccupations.map(({ name }) => name));
    parts.push(suggestion.organizationType === "staffing_company" ? t.supplies(occupations) : t.recruits(occupations));
  }
  const coverage = coverageText(suggestion.matchingOccupations, lang);
  if (coverage) parts.push(coverage);
  return parts.join(t.separator);
}

export function criteriaLists(suggestion: Suggestion, lang: Locale): { met: string[]; notMet: string[] } {
  const texts = criterionTexts(lang);
  return {
    met: suggestion.criteriaMet.map((name) => texts[name].met),
    notMet: suggestion.criteriaNotMet.map((name) => texts[name].notMet),
  };
}

export function partnerKindText(suggestion: Suggestion, lang: Locale): string {
  const kinds = requirementSuggestionTexts(lang).kinds;
  if (suggestion.organizationType === "staffing_company") return kinds.staffing;
  return suggestion.alsoOffersStaffing ? kinds.recruitmentAlsoStaffing : kinds.recruitment;
}

export function suggestionCountText(count: number, more: boolean, lang: Locale): string {
  const t = requirementSuggestionTexts(lang);
  return more ? t.countMore(count) : t.count(count);
}

// The disclosure of P2B Regulation article 5(3) (decided, user delegated): the order reads no payment, but two criteria
// use availability listings, which a partner adds only within the allowance of its plan (billing.plan_limits
// workforce_listings). Worded without plan names so that it stays true when the allowances change. The English export
// serves the ranking page, which reads it in English.
export function suggestionPlanDisclosureIn(lang: Locale): string {
  return requirementSuggestionTexts(lang).planDisclosure;
}

export const suggestionPlanDisclosure = suggestionPlanDisclosureIn("en");
