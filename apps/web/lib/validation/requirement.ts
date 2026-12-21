import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { jobValidationMessages } from "@/lib/i18n/messages/company/jobs-validation";
import { requirementValidation } from "@/lib/i18n/messages/network/requirement-validation";
import { ADDITIONAL_COUNTRIES_MAX } from "@/lib/requirements/limits";
import { characters } from "@/lib/utils";
import {
  amountField,
  CONTROL_CHARACTER,
  employmentTypes,
  LINE_BREAKS_AND_TABS,
  recruitmentPreferences,
  salaryIssues,
  salaryPeriods,
} from "@/lib/validation/job";
import { dateWithin, parseDate, todayUtc } from "@/lib/validation/passport";

type SaveArgs = Database["public"]["Functions"]["save_requirement"]["Args"];

// The arguments the form decides. The organisation comes from the address, the requirement id from the page; status,
// visibility, created_by and the dates of publishing are no arguments of save_requirement at all, so the mapper cannot
// carry them (FR-M1 AC2).
export type RequirementArgs = Omit<SaveArgs, "p_org" | "p_requirement">;

// The same bounds as the checks of workforce_requirements and save_requirement; the database stays the authority.
export const WORKERS_MAX = 100_000;
export const OCCUPATIONS_MAX = 10;
const SKILLS_MAX = 1_000;
const CITY_MAX = 100;
const TITLE_MAX = 120;
const EXPERIENCE_MAX = 50;
const DURATION_MAX = 120;
const START_MONTHS_AHEAD = 36;

export const partnerNeeds = ["none", "recruitment", "staffing", "both"] as const;
export type PartnerNeed = (typeof partnerNeeds)[number];

function wholeNumber(value: string, min: number, max: number): boolean {
  return /^\d+$/.test(value) && Number(value) >= min && Number(value) <= max;
}

type Texts = ReturnType<typeof requirementValidation>;

function optionalNumber(t: Texts, min: number, max: number) {
  return z
    .string()
    .trim()
    .refine((value) => value === "" || wholeNumber(value, min, max), { error: t.wholeNumber(min, max) });
}

function text(lang: Locale, max: number, tooLong: string, { lineBreaks = false } = {}) {
  return z
    .string()
    .trim()
    .refine((value) => characters(value) <= max, { error: tooLong })
    .refine((value) => !CONTROL_CHARACTER.test(lineBreaks ? value.replace(LINE_BREAKS_AND_TABS, "") : value), {
      error: jobValidationMessages(lang).noControlCharacters,
    });
}

function countryField(t: Texts) {
  return z
    .string({ error: t.selectCountry })
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/, { error: t.selectCountry });
}

function occupationRowSchema(t: Texts) {
  return z.object({
    occupation: z
      .string({ error: t.selectOccupation })
      .trim()
      .regex(/^\d{4}$/, { error: t.selectOccupation }),
    quantity: z
      .string({ error: t.enterQuantity })
      .trim()
      .min(1, { error: t.enterQuantity, abort: true })
      .refine((value) => wholeNumber(value, 1, WORKERS_MAX), { error: t.wholeNumber(1, WORKERS_MAX) }),
  });
}

// The form's own schema, with its errors in the page's language: numbers stay strings so the form can use it as its
// resolver; toRequirementArgs converts them. Keys the form does not own, such as status, created_by, organization_id or
// published_at, are dropped by the parse. today is the UTC date the start date is compared with, as save_requirement
// compares it.
export function requirementFormSchema(lang: Locale, today: string = todayUtc()) {
  const t = requirementValidation(lang);
  return z
    .object({
      title: text(lang, TITLE_MAX, t.titleTooLong(TITLE_MAX)),
      workersNeeded: z
        .string({ error: t.enterWorkers })
        .trim()
        .min(1, { error: t.enterWorkers, abort: true })
        .refine((value) => wholeNumber(value, 1, WORKERS_MAX), { error: t.wholeNumber(1, WORKERS_MAX) }),
      country: countryField(t),
      cityRegion: z
        .string({ error: t.enterCity })
        .trim()
        .min(1, { error: t.enterCity, abort: true })
        .pipe(text(lang, CITY_MAX, t.cityTooLong(CITY_MAX))),
      industry: z
        .string({ error: t.selectIndustry })
        .trim()
        .toUpperCase()
        .min(1, { error: t.selectIndustry }),
      // Further destination countries next to the main one (FR-M4); the plan decides whether the form offers them and
      // save_requirement whether they are written.
      destinations: z
        .array(z.object({ country: countryField(t) }))
        .max(ADDITIONAL_COUNTRIES_MAX, { error: t.destinationsMax(ADDITIONAL_COUNTRIES_MAX) }),
      occupations: z
        .array(occupationRowSchema(t))
        .min(1, { error: t.occupationsMin })
        .max(OCCUPATIONS_MAX, { error: t.occupationsMax(OCCUPATIONS_MAX) }),
      skills: text(lang, SKILLS_MAX, t.skillsTooLong(SKILLS_MAX), { lineBreaks: true }),
      experienceYears: optionalNumber(t, 0, EXPERIENCE_MAX),
      startDate: z
        .string({ error: t.enterStartDate })
        .trim()
        .superRefine((value, context) => {
          const message =
            value === ""
              ? t.enterStartDate
              : parseDate(value) === null
                ? t.validDate
                : value < today
                  ? t.startInPast
                  : !dateWithin(value, today, START_MONTHS_AHEAD)
                    ? t.startTooLate
                    : null;
          if (message) context.addIssue({ code: "custom", message });
        }),
      durationMonths: optionalNumber(t, 1, DURATION_MAX),
      employmentType: z
        .string({ error: t.selectEmploymentType })
        .pipe(z.enum(employmentTypes, { error: t.selectEmploymentType })),
      salaryMin: amountField(jobValidationMessages(lang).minimumSalary, lang),
      salaryMax: amountField(jobValidationMessages(lang).maximumSalary, lang),
      salaryCurrency: z
        .string()
        .trim()
        .toUpperCase()
        .refine((value) => value === "" || /^[A-Z]{3}$/.test(value), { error: t.selectCurrency }),
      salaryPeriod: z.union([z.literal(""), z.enum(salaryPeriods)], { error: t.selectPayPeriod }),
      accommodation: z.boolean().default(false),
      workPermitSupport: z.boolean().default(false),
      visaSupport: z.boolean().default(false),
      recruitmentPreference: z
        .string({ error: t.selectRecruitmentPreference })
        .pipe(z.enum(recruitmentPreferences, { error: t.selectRecruitmentPreference })),
      partnerNeed: z
        .string({ error: t.choosePartnerNeed })
        .pipe(z.enum(partnerNeeds, { error: t.choosePartnerNeed })),
    })
    .check((context) => {
      const value = context.value;
      const issue = (path: (string | number)[], message: string) =>
        context.issues.push({ code: "custom", input: value, path, message });

      salaryIssues(value, (path, message) => issue([path], message), lang);

      const destinations = [value.country, ...value.destinations.map((row) => row.country)];
      value.destinations.forEach((row, index) => {
        if (destinations.indexOf(row.country) !== index + 1) issue(["destinations", index, "country"], t.duplicateDestination);
      });

      const codes = value.occupations.map((row) => row.occupation);
      value.occupations.forEach((row, index) => {
        if (codes.indexOf(row.occupation) !== index) issue(["occupations", index, "occupation"], t.duplicateOccupation);
      });
      const quantities = value.occupations.map((row) => row.quantity);
      if (wholeNumber(value.workersNeeded, 1, WORKERS_MAX) && quantities.every((quantity) => wholeNumber(quantity, 1, WORKERS_MAX))) {
        const total = quantities.reduce((sum, quantity) => sum + Number(quantity), 0);
        if (value.occupations.length > 0 && total !== Number(value.workersNeeded)) {
          issue(["occupations"], t.quantitiesSum(Number(value.workersNeeded)));
        }
      }
    });
}

export type RequirementFormInput = z.input<ReturnType<typeof requirementFormSchema>>;
export type RequirementFormValues = z.output<ReturnType<typeof requirementFormSchema>>;

export const emptyRequirementForm: RequirementFormInput = {
  title: "",
  workersNeeded: "",
  country: "",
  cityRegion: "",
  industry: "",
  destinations: [],
  occupations: [{ occupation: "", quantity: "" }],
  skills: "",
  experienceYears: "",
  startDate: "",
  durationMonths: "",
  employmentType: "",
  salaryMin: "",
  salaryMax: "",
  salaryCurrency: "",
  salaryPeriod: "",
  accommodation: false,
  workPermitSupport: false,
  visaSupport: false,
  recruitmentPreference: "",
  partnerNeed: "",
};

const optional = (value: string): number | undefined => (value === "" ? undefined : Number(value));

// The currency and the pay period only mean something with an amount, so they are not sent without one. An empty
// optional value is left out, which save_requirement stores as null, so an edit clears it rather than keeping it.
export function toRequirementArgs(values: RequirementFormValues): RequirementArgs {
  const hasSalary = values.salaryMin !== "" || values.salaryMax !== "";
  return {
    p_title: values.title === "" ? undefined : values.title,
    p_workers_needed: Number(values.workersNeeded),
    p_country_code: values.country,
    p_city_region: values.cityRegion,
    p_industry_code: values.industry,
    p_additional_countries: values.destinations.map((row) => row.country),
    p_occupations: values.occupations.map((row) => ({ occupation_id: row.occupation, quantity: Number(row.quantity) })),
    p_skills: values.skills === "" ? undefined : values.skills,
    p_experience_years: optional(values.experienceYears),
    p_start_date: values.startDate,
    p_duration_months: optional(values.durationMonths),
    p_employment_type: values.employmentType,
    p_salary_min: optional(values.salaryMin),
    p_salary_max: optional(values.salaryMax),
    p_salary_currency: hasSalary ? values.salaryCurrency : undefined,
    p_salary_period: hasSalary && values.salaryPeriod !== "" ? values.salaryPeriod : undefined,
    p_accommodation: values.accommodation,
    p_work_permit_support: values.workPermitSupport,
    p_visa_support: values.visaSupport,
    p_recruitment_preference: values.recruitmentPreference,
    p_partner_need: values.partnerNeed,
  };
}

export const requirementIdSchema = z.uuid();
