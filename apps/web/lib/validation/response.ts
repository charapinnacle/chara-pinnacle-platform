import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { jobValidationMessages } from "@/lib/i18n/messages/company/jobs-validation";
import { responseRefusalMessages } from "@/lib/i18n/messages/network/response-refusals";
import { workforceResponseMessages } from "@/lib/i18n/messages/network/workforce-response";
import {
  documentsLimitText,
  feeInclusions,
  feeModels,
  feeModelsByKind,
  hasAmount,
  hasCurrency,
  termNeeded,
  type FeeInclusion,
  type PartnerKind,
} from "@/lib/responses/presentation";

export { feeInclusionLabels, feeInclusions, type FeeInclusion } from "@/lib/responses/presentation";
import { characters } from "@/lib/utils";
import { CONTROL_CHARACTER, LINE_BREAKS_AND_TABS } from "@/lib/validation/job";
import { dateWithin, parseDate, todayUtc } from "@/lib/validation/passport";

type RespondArgs = Database["public"]["Functions"]["respond_to_invitation"]["Args"];

// The arguments the form decides, the same for respond_to_invitation and update_response. The partner comes from the
// address and the requirement or response from the page; status, version and organization_id are no arguments of either
// function, so the mapper cannot carry them (FR-O2 AC2).
export type ResponseArgs = Omit<RespondArgs, "p_org" | "p_requirement">;

// The bounds of private.response_proposal and of the check partner_responses_fee; the database stays the authority.
export const TIMELINE_MAX = 1_000;
export const EXPERIENCE_MIN = 20;
export const EXPERIENCE_MAX = 4_000;
export const NOTES_MAX = 2_000;
export const WITHDRAWAL_REASON_MAX = 500;
const AVAILABLE_MONTHS_AHEAD = 36;
const AMOUNT_MAX = 9_999_999.99;
const PERCENT_MAX = 100;

// The field errors in English, for the pages not yet in other languages; a translated page passes its language to the
// schemas below.

function noControlCharacters(value: string): boolean {
  return !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, ""));
}

function optionalText(max: number, tooLong: (max: number) => string, lang: Locale) {
  return z
    .string()
    .trim()
    .refine((value) => characters(value) <= max, { error: tooLong(max) })
    .refine(noControlCharacters, { error: jobValidationMessages(lang).noControlCharacters });
}

// The terms a partner adds beside its response (public.response_terms): the skills of the workers and what the fee
// covers, so employers compare quotes on the same footing. Every one is optional.
export const languageLevels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export const CERTIFICATES_MAX = 300;
function optionalWhole(max: number, message: string, min = 0) {
  return z
    .string()
    .trim()
    .refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) >= min && Number(value) <= max), { error: message });
}

function termsFields(lang: Locale) {
  const t = workforceResponseMessages(lang);
  return {
    languageCode: z.string().trim().toLowerCase(),
    languageLevel: z.string().trim().refine((value) => value === "" || (languageLevels as readonly string[]).includes(value), {
      error: t.levelRange,
    }),
    minExperienceYears: optionalWhole(50, t.yearsRange),
    certificates: optionalText(CERTIFICATES_MAX, t.tooLong.certificates, lang),
    feeIncludes: z.array(z.enum(feeInclusions)),
    guaranteeDays: optionalWhole(365, t.daysRange),
    leadTimeWeeks: optionalWhole(104, t.leadWeeksRange, 1),
    assignmentWeeks: optionalWhole(260, t.assignmentWeeksRange, 1),
  };
}

// The values the form keeps of the response it edits: update_response keeps an unchanged capacity above today's maximum
// and an unchanged date in the past, so the form does too.
export type KeptValues = { capacity: number; availableFrom: string };

// kind is the partner's: it sets the fee models offered and the term the fee needs (private.partner_fee_models).
type SchemaOptions = { maxCapacity: number; kind: PartnerKind; today?: string; kept?: KeptValues; lang: Locale };

// The form's own schema (FR-O2 AC2): numbers stay strings so that the form can use it as its resolver; toResponseArgs
// converts them. Keys the form does not own, such as status, version or organization_id, are dropped by the parse. today
// is the UTC date available_from is compared with, as private.response_proposal compares it.
export function responseFormSchema({ maxCapacity, kind, today = todayUtc(), kept, lang }: SchemaOptions) {
  const t = workforceResponseMessages(lang);
  const refusals = responseRefusalMessages(lang);
  const experience = refusals.experienceLength(EXPERIENCE_MIN, EXPERIENCE_MAX);
  return z
    .object({
      capacity: z
        .string({ error: t.capacityRequired })
        .trim()
        .min(1, { error: t.capacityRequired, abort: true })
        .regex(/^\d+$/, { error: refusals.capacityWhole, abort: true })
        .refine((value) => Number(value) >= 1, { error: refusals.capacityWhole, abort: true })
        .refine((value) => Number(value) <= maxCapacity || Number(value) === kept?.capacity, {
          error: refusals.capacityAbove(maxCapacity),
        }),
      availableFrom: z
        .string({ error: t.availableFromRequired })
        .trim()
        .superRefine((value, context) => {
          if (value !== "" && value === kept?.availableFrom) return;
          const message =
            value === ""
              ? t.availableFromRequired
              : parseDate(value) === null
                ? t.validDate
                : value < today
                  ? t.availableFromPast
                  : !dateWithin(value, today, AVAILABLE_MONTHS_AHEAD)
                    ? refusals.availableFromLate
                    : null;
          if (message) context.addIssue({ code: "custom", message });
        }),
      timelineNote: optionalText(TIMELINE_MAX, t.tooLong.timeline, lang),
      experienceNote: z
        .string({ error: experience })
        .trim()
        .refine((value) => characters(value) >= EXPERIENCE_MIN && characters(value) <= EXPERIENCE_MAX, { error: experience })
        .refine(noControlCharacters, { error: jobValidationMessages(lang).noControlCharacters }),
      feeModel: z.string({ error: refusals.feeModelRequired }).pipe(z.enum(feeModels, { error: refusals.feeModelRequired })),
      feeAmount: z.string().trim(),
      feeCurrency: z.string().trim().toUpperCase(),
      notes: optionalText(NOTES_MAX, t.tooLong.notes, lang),
      ...termsFields(lang),
    })
    .check((context) => {
      const value = context.value;
      const issue = (path: string, message: string) => context.issues.push({ code: "custom", input: value, path: [path], message });
      if (value.languageLevel !== "" && value.languageCode === "") issue("languageCode", t.levelNeedsLanguage);
      if (!feeModelsByKind[kind].includes(value.feeModel)) issue("feeModel", refusals.feeModelForKind);
      const needed = termNeeded(kind, value.feeModel);
      if (needed && value[needed] === "") issue(needed, t.termRequired[needed]);
      if (hasAmount(value.feeModel)) {
        const amount = value.feeAmount;
        const percent = value.feeModel === "percent_first_year_salary";
        if (amount === "") issue("feeAmount", t.amountRequired);
        else if (!/^\d+(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) issue("feeAmount", percent ? t.percentRange : t.amountFormat);
        else if (percent && Number(amount) > PERCENT_MAX) issue("feeAmount", t.percentRange);
        else if (!percent && Number(amount) > AMOUNT_MAX) issue("feeAmount", t.amountTooHigh);
      }
      if (hasCurrency(value.feeModel) && !/^[A-Z]{3}$/.test(value.feeCurrency)) issue("feeCurrency", refusals.currencyRequired);
    });
}

export type ResponseFormInput = z.input<ReturnType<typeof responseFormSchema>>;
export type ResponseFormValues = z.output<ReturnType<typeof responseFormSchema>>;

export const emptyResponseForm: ResponseFormInput = {
  capacity: "",
  availableFrom: "",
  timelineNote: "",
  experienceNote: "",
  feeModel: "",
  feeAmount: "",
  feeCurrency: "",
  notes: "",
  languageCode: "",
  languageLevel: "",
  minExperienceYears: "",
  certificates: "",
  feeIncludes: [],
  guaranteeDays: "",
  leadTimeWeeks: "",
  assignmentWeeks: "",
};

export type ResponseTermsArgs = {
  p_language_code?: string;
  p_language_level?: string;
  p_min_experience_years?: number;
  p_certificates?: string;
  p_fee_includes: FeeInclusion[];
  p_guarantee_days?: number;
  p_lead_time_weeks?: number;
  p_assignment_weeks?: number;
};

// The terms for set_response_terms; an empty field is left out, which the function stores as none.
export function toResponseTermsArgs(values: ResponseFormValues): ResponseTermsArgs {
  const whole = (value: string) => (value === "" ? undefined : Number(value));
  return {
    p_language_code: values.languageCode === "" ? undefined : values.languageCode,
    p_language_level: values.languageLevel === "" ? undefined : values.languageLevel,
    p_min_experience_years: whole(values.minExperienceYears),
    p_certificates: values.certificates === "" ? undefined : values.certificates,
    p_fee_includes: values.feeIncludes,
    p_guarantee_days: whole(values.guaranteeDays),
    p_lead_time_weeks: whole(values.leadTimeWeeks),
    p_assignment_weeks: whole(values.assignmentWeeks),
  };
}

// The amount only for a fee model that has one, the currency only for one priced in a currency: a value left in a
// field the form hid is not sent. An empty optional text is left out, which the functions store as null.
export function toResponseArgs(values: ResponseFormValues): ResponseArgs {
  return {
    p_capacity: Number(values.capacity),
    p_available_from: values.availableFrom,
    p_experience_note: values.experienceNote,
    p_fee_model: values.feeModel,
    p_fee_amount: hasAmount(values.feeModel) ? Number(values.feeAmount) : undefined,
    p_fee_currency: hasCurrency(values.feeModel) ? values.feeCurrency : undefined,
    p_timeline_note: values.timelineNote === "" ? undefined : values.timelineNote,
    p_notes: values.notes === "" ? undefined : values.notes,
  };
}

// The withdrawal of FR-N2 AC8: an optional reason the employer reads, trimmed, up to 500 characters.
export const withdrawFormSchemaIn = byLang((lang) =>
  z.object({ reason: optionalText(WITHDRAWAL_REASON_MAX, workforceResponseMessages(lang).tooLong.reason, lang) }),
);

export const withdrawFormSchema = withdrawFormSchemaIn(defaultLocale);

export type WithdrawFormInput = z.input<typeof withdrawFormSchema>;
export type WithdrawFormOutput = z.output<typeof withdrawFormSchema>;

// The capacity tolerance of a requirement (FR-O2 AC4): a whole per cent from 0 to 100.
export const toleranceFormSchemaIn = byLang((lang) =>
  z.object({
    percent: z
      .string()
      .trim()
      .refine((value) => /^\d{1,3}$/.test(value) && Number(value) <= 100, { error: responseRefusalMessages(lang).toleranceRange }),
  }),
);

export const toleranceFormSchema = toleranceFormSchemaIn(defaultLocale);

export type ToleranceFormInput = z.input<typeof toleranceFormSchema>;

// The checks of register_response_document before an upload URL is asked for (FR-O2 AC5): a PDF of 1 byte to 15 MB whose
// name is 5 to 120 characters ending in .pdf, and room left under the documents limit. The scan checks the content.
export const DOCUMENT_SIZE_MAX = 15 * 1024 * 1024;
export const DOCUMENT_NAME_MAX = 120;
export const DOCUMENT_TYPE = "application/pdf";
export type DocumentFile = { name: string; size: number; type: string };

export function documentFileIssue(file: DocumentFile, attached: number, max: number, lang: Locale): string | null {
  const t = workforceResponseMessages(lang);
  if (attached >= max) return `${documentsLimitText(max, lang)}.`;
  if (file.type !== DOCUMENT_TYPE || !/\.pdf$/i.test(file.name)) return t.documentNotPdf;
  if (file.size < 1 || file.size > DOCUMENT_SIZE_MAX) return t.documentTooLarge;
  const name = file.name.trim();
  if (characters(name) < 5 || characters(name) > DOCUMENT_NAME_MAX || /[\\/]/.test(name) || CONTROL_CHARACTER.test(name)) {
    return t.documentName;
  }
  return null;
}

// The note of a decision (FR-O3 AC5): optional, trimmed, up to 1,000 characters; the partner of that response reads it.
export const DECISION_NOTE_MAX = 1_000;

export const decisionFormSchemaIn = byLang((lang) =>
  z.object({ note: optionalText(DECISION_NOTE_MAX, workforceResponseMessages(lang).tooLong.note, lang) }),
);

export const decisionFormSchema = decisionFormSchemaIn(defaultLocale);

export type DecisionFormInput = z.input<typeof decisionFormSchema>;
export type DecisionFormOutput = z.output<typeof decisionFormSchema>;
