import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { jobValidationMessages } from "@/lib/i18n/messages/company/jobs-validation";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { characters } from "@/lib/utils";

type JobInsertRow = Database["public"]["Tables"]["jobs"]["Insert"];

// The only columns a client may send when it creates a vacancy; status, moderation_state, deleted_at, created_by and
// the hiring-on-behalf organisation belong to the server and are not in this type, so the mapper cannot carry them.
type JobInsert = Pick<
  JobInsertRow,
  | "organization_id"
  | "title"
  | "description"
  | "occupation_id"
  | "industry_code"
  | "country_code"
  | "city"
  | "employment_type"
  | "salary_min"
  | "salary_max"
  | "salary_currency"
  | "salary_period"
  | "accommodation"
  | "visa_support"
  | "recruitment_preference"
  | "required_experience_years"
>;

// The organization is fixed at creation: the update grant leaves it out, so an update that named it would be refused.
type JobUpdate = Omit<JobInsert, "organization_id">;

export const employmentTypes = ["full_time", "part_time", "contract", "temporary", "seasonal"] as const;
export const salaryPeriods = ["hour", "month", "year"] as const;
export const recruitmentPreferences = ["local", "international", "both"] as const;

export const employmentTypeOptionsIn = byLang((lang) =>
  employmentTypes.map((value) => ({ value, label: jobFieldMessages(lang).employmentTypes[value] })),
);
export const salaryPeriodOptionsIn = byLang((lang) => salaryPeriods.map((value) => ({ value, label: jobFieldMessages(lang).salaryPeriods[value] })));
export const recruitmentPreferenceOptionsIn = byLang((lang) =>
  recruitmentPreferences.map((value) => ({ value, label: jobFieldMessages(lang).recruitment[value] })),
);

const MAX_AMOUNT = 9_999_999.99;
export const MAX_REQUIRED_EXPERIENCE = 40;

export const CONTROL_CHARACTER = /[\p{Cc}\p{Zl}\p{Zp}]/u;
export const LINE_BREAKS_AND_TABS = /[\t\n\r]/g;

// label names the field in the language of lang, as jobValidationMessages(lang).minimumSalary does.
export function amountField(label: string, lang: Locale) {
  const t = jobValidationMessages(lang);
  return z
    .string()
    .trim()
    .superRefine((value, context) => {
      if (value === "") return;
      if (!/^\d+(\.\d+)?$/.test(value)) {
        context.addIssue({ code: "custom", message: t.amountFormat });
      } else if (value.includes(".") && value.split(".")[1].length > 2) {
        context.addIssue({ code: "custom", message: t.amountDecimals(label) });
      } else if (Number(value) > MAX_AMOUNT) {
        context.addIssue({ code: "custom", message: t.amountTooLarge(label) });
      }
    });
}

// The form's own schema: the amounts stay strings so that the form can use it as its resolver; toJobUpdate converts them.
// Keys the form does not own, such as status or created_by, are dropped by the parse.
export const jobFormSchema = byLang((lang) => {
  const t = jobValidationMessages(lang);
  return z
    .object({
      title: z
        .string({ error: t.titleRequired })
        .trim()
        .min(1, { error: t.titleRequired })
        .refine((value) => characters(value) >= 5, { error: t.titleTooShort })
        .refine((value) => characters(value) <= 120, { error: t.titleTooLong })
        .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.noControlCharacters }),
      description: z
        .string({ error: t.descriptionRequired })
        .trim()
        .min(1, { error: t.descriptionRequired })
        .refine((value) => characters(value) >= 50, { error: t.descriptionTooShort })
        .refine((value) => characters(value) <= 10_000, { error: t.descriptionTooLong })
        .refine((value) => !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, "")), {
          error: t.noControlCharacters,
        }),
      occupation: z
        .string({ error: t.selectOccupation })
        .trim()
        .regex(/^\d{4}$/, { error: t.selectOccupation }),
      industry: z
        .string({ error: t.selectIndustry })
        .trim()
        .toUpperCase()
        .min(1, { error: t.selectIndustry }),
      country: z
        .string({ error: t.selectCountry })
        .trim()
        .toUpperCase()
        .regex(/^[A-Z]{2}$/, { error: t.selectCountry }),
      city: z
        .string({ error: t.cityRequired })
        .trim()
        .min(1, { error: t.cityRequired })
        .refine((value) => characters(value) <= 100, { error: t.cityTooLong })
        .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.noControlCharacters }),
      employmentType: z
        .string({ error: t.selectEmploymentType })
        .pipe(z.enum(employmentTypes, { error: t.selectEmploymentType })),
      salaryMin: amountField(t.minimumSalary, lang),
      salaryMax: amountField(t.maximumSalary, lang),
      salaryCurrency: z
        .string()
        .trim()
        .toUpperCase()
        .refine((value) => value === "" || /^[A-Z]{3}$/.test(value), { error: t.selectCurrency }),
      salaryPeriod: z.union([z.literal(""), z.enum(salaryPeriods)], { error: t.selectPayPeriod }),
      accommodation: z.boolean().default(false),
      visaSupport: z.boolean().default(false),
      recruitmentPreference: z
        .string({ error: t.selectRecruitmentPreference })
        .pipe(z.enum(recruitmentPreferences, { error: t.selectRecruitmentPreference })),
      requiredExperience: z
        .string()
        .trim()
        .refine((value) => value === "" || (/^\d{1,2}$/.test(value) && Number(value) <= MAX_REQUIRED_EXPERIENCE), {
          error: t.requiredExperienceFormat(MAX_REQUIRED_EXPERIENCE),
        }),
    })
    .check((context) =>
      salaryIssues(
        context.value,
        (path, message) => context.issues.push({ code: "custom", input: context.value, path: [path], message }),
        lang,
      ),
    );
});

type SalaryValues = { salaryMin: string; salaryMax: string; salaryCurrency: string; salaryPeriod: string };

// The salary rules of FR-C1, shared with the workforce requirement form (FR-M1): an amount needs a currency and a pay
// period, and the minimum is not above the maximum.
export function salaryIssues(
  { salaryMin, salaryMax, salaryCurrency, salaryPeriod }: SalaryValues,
  issue: (path: keyof SalaryValues, message: string) => void,
  lang: Locale,
): void {
  if (salaryMin === "" && salaryMax === "") return;
  const t = jobValidationMessages(lang);
  if (salaryMin !== "" && salaryMax !== "" && Number(salaryMin) > Number(salaryMax)) issue("salaryMin", t.salaryOrder);
  if (salaryCurrency === "") issue("salaryCurrency", t.currencyWithSalary);
  if (salaryPeriod === "") issue("salaryPeriod", t.payPeriodWithSalary);
}

export type JobFormInput = z.input<ReturnType<typeof jobFormSchema>>;
export type JobFormValues = z.output<ReturnType<typeof jobFormSchema>>;

// The currency and the pay period only mean something with an amount, so they are not sent without one. An edit sends
// every content column, so an emptied salary is cleared rather than kept.
export function toJobUpdate(values: JobFormValues): JobUpdate {
  const hasSalary = values.salaryMin !== "" || values.salaryMax !== "";
  return {
    title: values.title,
    description: values.description,
    occupation_id: values.occupation,
    industry_code: values.industry,
    country_code: values.country,
    city: values.city,
    employment_type: values.employmentType,
    salary_min: values.salaryMin === "" ? null : Number(values.salaryMin),
    salary_max: values.salaryMax === "" ? null : Number(values.salaryMax),
    salary_currency: hasSalary ? values.salaryCurrency : null,
    salary_period: hasSalary && values.salaryPeriod !== "" ? values.salaryPeriod : null,
    accommodation: values.accommodation,
    visa_support: values.visaSupport,
    recruitment_preference: values.recruitmentPreference,
    required_experience_years: values.requiredExperience === "" ? null : Number(values.requiredExperience),
  };
}

export function toJobInsert(values: JobFormValues, organizationId: string): JobInsert {
  return { organization_id: organizationId, ...toJobUpdate(values) };
}

export const jobIdSchema = z.uuid();

const CURSOR_SEPARATOR = "|";

// A page of the vacancy list ends at the creation time and id of its last row; the next page starts after it.
const jobCursorSchema = z
  .string()
  .transform((value) => value.split(CURSOR_SEPARATOR))
  .pipe(z.tuple([z.iso.datetime({ offset: true }), z.uuid()]))
  .transform(([createdAt, id]) => ({ createdAt, id }));

export type JobCursor = z.output<typeof jobCursorSchema>;

export function parseJobCursor(value: unknown): JobCursor | null {
  const parsed = jobCursorSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export function formatJobCursor({ createdAt, id }: JobCursor): string {
  return `${createdAt}${CURSOR_SEPARATOR}${id}`;
}

// The exact shape of the next_cursor of the keyset lists of the database (saved vacancies, applications). Dropping a
// cursor the function would refuse makes a mistyped address show the first page, not an error page; parseJobCursor adds
// the calendar check the pattern lacks.
const LIST_CURSOR = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{6}Z\|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function parseListCursor(value: unknown): string | null {
  return typeof value === "string" && LIST_CURSOR.test(value) && parseJobCursor(value) ? value : null;
}
