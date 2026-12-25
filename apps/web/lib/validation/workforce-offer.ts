import * as z from "zod";
import type { Database } from "@chara-pinnacle/db-types";
import type { Noun } from "@/lib/chips";
import type { Locale } from "@/lib/i18n/locale";
import { workforceOfferMessages } from "@/lib/i18n/messages/network/workforce-offer";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import type { PartnerType } from "@/lib/validation/sign-up";

type ServiceType = Database["public"]["Enums"]["partner_service_type"];
type RecruitmentType = Database["public"]["Enums"]["recruitment_preference"];
type SizeBand = Database["public"]["Enums"]["workforce_size_band"];

export const recruitmentTypes = ["local", "international", "both"] as const satisfies readonly RecruitmentType[];
// A permanent hire is recruitment (recruitmentType), not a staffing type; the database refuses it.
export const staffingTypes = ["temporary", "contract", "project"] as const satisfies readonly ServiceType[];
export const sizeBands = ["1_49", "50_249", "250_999", "1000_plus"] as const satisfies readonly SizeBand[];

// English, for the tests; a page reads workforceOfferLabels(lang).
const english = workforceOfferLabels("en");

export const occupationNoun: Noun = english.occupationNoun;

const codeList = (pattern: RegExp, normalise: (code: string) => string, fromList: string) =>
  z
    .array(z.string().trim().transform(normalise).pipe(z.string().regex(pattern, { error: fromList })))
    .transform((codes) => [...new Set(codes)]);

// The founded year is typed; empty means not given.
const YEAR = /^\d{4}$/;

// What you offer (FR-K2). A staffing company names at least one staffing type; a recruitment company ticks "We also
// supply staff" to name staffing types, and then at least one [d2.4].
export function workforceOfferSchema(type: PartnerType, lang: Locale) {
  const t = workforceOfferMessages(lang).errors;
  return z
    .object({
      occupations: codeList(/^\d{4}$/, (code) => code, t.fromList).refine((codes) => codes.length > 0, {
        error: t.occupationRequired,
      }),
      industries: codeList(/^[A-Z]$/, (code) => code.toUpperCase(), t.fromList),
      languages: codeList(/^[a-z]{2}$/, (code) => code.toLowerCase(), t.fromList),
      recruitmentType: z
        .string({ error: t.recruitmentTypeRequired })
        .pipe(z.enum(recruitmentTypes, { error: t.recruitmentTypeRequired })),
      staffingService: z.boolean(),
      staffingTypes: z.array(z.enum(staffingTypes, { error: t.fromList })).transform((codes) => [...new Set(codes)]),
      sizeBand: z.string().pipe(z.enum(["", ...sizeBands], { error: t.fromList })),
      foundedYear: z
        .string()
        .trim()
        .refine((value) => value === "" || YEAR.test(value), { error: t.enterYear })
        .refine((value) => !YEAR.test(value) || (Number(value) >= 1800 && Number(value) <= new Date().getFullYear()), {
          error: () => t.yearBetween(new Date().getFullYear()),
        }),
    })
    .superRefine((offer, context) => {
      const needsTypes = type === "staffing_company" || offer.staffingService;
      if (needsTypes && offer.staffingTypes.length === 0) {
        context.addIssue({ code: "custom", path: ["staffingTypes"], message: t.staffingTypeRequired });
      }
    });
}

export type WorkforceOfferInput = z.input<ReturnType<typeof workforceOfferSchema>>;
export type WorkforceOffer = z.output<ReturnType<typeof workforceOfferSchema>>;

// The service types the database stores: the staffing types of a staffing company; staffing and its types for a
// recruitment company that supplies staff, nothing otherwise (types left ticked while staffing is off are dropped).
export function toServiceTypes(type: PartnerType, offer: Pick<WorkforceOffer, "staffingService" | "staffingTypes">): ServiceType[] {
  if (type === "staffing_company") return offer.staffingTypes;
  return offer.staffingService ? ["staffing", ...offer.staffingTypes] : [];
}

export function fromServiceTypes(services: readonly ServiceType[]): Pick<WorkforceOfferInput, "staffingService" | "staffingTypes"> {
  return {
    staffingService: services.includes("staffing"),
    staffingTypes: staffingTypes.filter((service) => services.includes(service)),
  };
}
