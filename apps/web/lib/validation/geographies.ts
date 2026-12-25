import * as z from "zod";
import type { Noun } from "@/lib/chips";
import type { Locale } from "@/lib/i18n/locale";
import { workforceGeographiesMessages } from "@/lib/i18n/messages/network/workforce-geographies";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import type { PartnerType } from "@/lib/validation/sign-up";

// The number of reference countries: no list can name more (FR-K1).
const MAX_COUNTRIES = 250;

// The served countries are worded after the partner type (FR-K1 AC9): a staffing company supplies workers. English, for
// the tests; a page reads workforceGeographiesMessages(lang).servedQuestion.
export const servedQuestion: Record<PartnerType, string> = workforceGeographiesMessages("en").servedQuestion;

const countryList = (required: string, fromList: string) =>
  z
    .array(z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, { error: fromList }))
    .min(1, { error: required })
    .max(MAX_COUNTRIES, { error: fromList })
    .transform((codes) => [...new Set(codes)]);

export function geographiesSchema(type: PartnerType, lang: Locale) {
  const t = workforceGeographiesMessages(lang);
  return z.object({
    sourcesFrom: countryList(t.sourcesRequired, t.countriesFromList),
    servesMarket: countryList(t.servedRequired[type], t.countriesFromList),
  });
}

export type GeographiesInput = z.input<ReturnType<typeof geographiesSchema>>;

// English, for the tests; a page reads workforceOfferLabels(lang).countryNoun.
export const countryNoun: Noun = workforceOfferLabels("en").countryNoun;
