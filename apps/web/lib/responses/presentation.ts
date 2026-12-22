import type { Database } from "@chara-pinnacle/db-types";
import { formatCount, formatDate } from "@/lib/i18n/format";
import { intlLocale, locales, type Locale } from "@/lib/i18n/locale";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import type { StatusTone } from "@/lib/status-tone";

type Enums = Database["public"]["Enums"];
export type ResponseStatus = Enums["response_status"];
export type FeeModel = Enums["fee_model"];

export const responseStatuses = [
  "submitted",
  "updated",
  "withdrawn",
  "shortlisted",
  "selected",
  "declined",
] as const satisfies readonly ResponseStatus[];

export const feeModels = [
  "fee_per_hire",
  "percent_first_year_salary",
  "hourly_rate",
  "monthly_rate",
  "on_request",
] as const satisfies readonly FeeModel[];

// A recruitment company quotes a placement fee, a staffing company a rate; one that does both quotes either. Mirrors
// private.partner_fee_models, which refuses the others.
export type PartnerKind = "recruitment" | "staffing" | "both";

export const feeModelsByKind: Record<PartnerKind, readonly FeeModel[]> = {
  recruitment: ["fee_per_hire", "percent_first_year_salary", "on_request"],
  staffing: ["hourly_rate", "monthly_rate", "on_request"],
  both: feeModels,
};

// The term a fee needs, as private.response_terms_needed: a guarantee with a placement fee, the assignment length with a
// rate; on request asks for the one of the partner's kind.
export function termNeeded(kind: PartnerKind, fee: FeeModel | ""): "guaranteeDays" | "assignmentWeeks" | null {
  if (fee === "fee_per_hire" || fee === "percent_first_year_salary") return "guaranteeDays";
  if (fee === "hourly_rate" || fee === "monthly_rate") return "assignmentWeeks";
  if (fee === "on_request" && kind !== "both") return kind === "recruitment" ? "guaranteeDays" : "assignmentWeeks";
  return null;
}

export const feeModelDescriptions: Record<FeeModel, string> = responseLabels("en").feeModelDescriptions;

// The fee models that carry an amount in a currency; a percentage has no currency and On request no amount (the check
// partner_responses_fee of V44).
export function hasCurrency(model: FeeModel | ""): boolean {
  return model === "fee_per_hire" || model === "hourly_rate" || model === "monthly_rate";
}

export function hasAmount(model: FeeModel | ""): boolean {
  return model !== "" && model !== "on_request";
}

const amountFormats = new Map(locales.map((lang) => [lang, new Intl.NumberFormat(intlLocale(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })]));
const percentFormats = new Map(locales.map((lang) => [lang, new Intl.NumberFormat(intlLocale(lang), { style: "percent", maximumFractionDigits: 2 })]));

// An amount with its currency code where the language puts it ("EUR 1,500.00", "1.500,00 EUR"), a plain space between the
// two and the language's own digit grouping; without a currency, the amount alone.
function moneyText(amount: number, currency: string | null, lang: Locale): string {
  if (!currency || !/^[A-Z]{3}$/.test(currency)) return amountFormats.get(lang)!.format(amount);
  const format = new Intl.NumberFormat(intlLocale(lang), { style: "currency", currency, currencyDisplay: "code", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return format
    .formatToParts(amount)
    .map((part) => (part.type === "literal" && part.value.trim() === "" ? " " : part.value))
    .join("");
}

// The proposal's fee in words, as the partner entered it: no conversion between currencies.
export function feeText(model: FeeModel, amount: number | null, currency: string | null, lang: Locale): string {
  const t = responseLabels(lang);
  if (model === "on_request" || amount === null) return t.feeModels.on_request;
  if (model === "percent_first_year_salary") return t.percentOfSalary(percentFormats.get(lang)!.format(amount / 100));
  const money = moneyText(amount, currency, lang);
  if (model === "hourly_rate") return t.perHour(money);
  if (model === "monthly_rate") return t.perMonth(money);
  return t.perHire(money);
}

export const responseTones: Record<ResponseStatus, StatusTone> = {
  submitted: "info",
  updated: "info",
  withdrawn: "neutral",
  shortlisted: "success",
  selected: "success",
  declined: "neutral",
};

// The moves of update_response and withdraw_response: until the employer decides (FR-N2, FR-O2).
export function isLive(status: ResponseStatus): boolean {
  return status === "submitted" || status === "updated";
}

// The decisions of FR-O3 and the moves of decide_response (private.response_decision_allowed): submitted or updated to
// any of the three, shortlisted to selected or declined; selected, declined and withdrawn are final.
export const responseDecisions = ["shortlisted", "selected", "declined"] as const satisfies readonly ResponseStatus[];
export type ResponseDecision = (typeof responseDecisions)[number];

export function decisionsFor(status: ResponseStatus): ResponseDecision[] {
  if (isLive(status)) return [...responseDecisions];
  if (status === "shortlisted") return ["selected", "declined"];
  return [];
}

// Whether a partner may submit candidates by its response (FR-O3 step Open submissions): a selection opens them, a
// shortlist only when the employer allows it.
export function submissionsOpen(status: ResponseStatus, allowed: boolean): boolean {
  return status === "selected" || (status === "shortlisted" && allowed);
}

export function myResponsesCountText(count: number, more: boolean, lang: Locale): string {
  const t = responseLabels(lang);
  return more ? t.shownMore(count) : t.shown(count);
}

// The fields of a proposal in the order of the form, as list_response_versions names them (private.partner_response_fields).
export const responseFields = [
  "capacity",
  "available_from",
  "timeline_note",
  "experience_note",
  "fee_model",
  "fee_amount",
  "fee_currency",
  "notes",
] as const;
export type ResponseField = (typeof responseFields)[number];

export function workersOfferedText(count: number, lang: Locale): string {
  return requirementLabels(lang).workers(count);
}

// "You can attach up to five documents" (FR-O2 AC5): the limit is a setting (decision 3.3), in words while it is small in
// English, in figures in the other languages.
const englishNumberWords = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

export function documentsLimitText(max: number, lang: Locale): string {
  const t = responseLabels(lang);
  if (max === 1) return t.documentsLimitOne;
  const spelled = lang === "en" ? (englishNumberWords[max] ?? formatCount(max, lang)) : formatCount(max, lang);
  return t.documentsLimit(spelled, max);
}

// One version of a proposal as list_response_versions keeps it (FR-O2 AC8, AC9).
export type ResponsePayload = {
  capacity: number | null;
  availableFrom: string | null;
  timelineNote: string | null;
  experienceNote: string | null;
  feeModel: FeeModel | null;
  feeAmount: number | null;
  feeCurrency: string | null;
  notes: string | null;
};

export type ResponseVersion = { version: number; createdAt: string; changedFields: ResponseField[]; payload: ResponsePayload };

export type ResponseChangeLine = { label: string; before: string; after: string };

function payloadFee(payload: ResponsePayload, lang: Locale): string {
  return payload.feeModel ? feeText(payload.feeModel, payload.feeAmount, payload.feeCurrency, lang) : responseLabels(lang).notGiven;
}

function valueText(field: Exclude<ResponseField, "fee_model" | "fee_amount" | "fee_currency">, payload: ResponsePayload, lang: Locale): string {
  const notGiven = responseLabels(lang).notGiven;
  switch (field) {
    case "capacity":
      return payload.capacity === null ? notGiven : workersOfferedText(payload.capacity, lang);
    case "available_from":
      return payload.availableFrom ? formatDate(payload.availableFrom, lang) : notGiven;
    case "timeline_note":
      return payload.timelineNote ?? notGiven;
    case "experience_note":
      return payload.experienceNote ?? notGiven;
    case "notes":
      return payload.notes ?? notGiven;
  }
}

const isFeeField = (field: ResponseField): field is "fee_model" | "fee_amount" | "fee_currency" =>
  field === "fee_model" || field === "fee_amount" || field === "fee_currency";

// What one version changed against the one before, in the order of the form: the three fee fields read as one line ("EUR
// 1,500.00 per hire" to "EUR 1,400.00 per hire"). Version 1 changed nothing.
export function versionChangeLines(version: ResponseVersion, previous: ResponseVersion | undefined, lang: Locale): ResponseChangeLine[] {
  if (!previous) return [];
  const t = responseLabels(lang);
  const lines: ResponseChangeLine[] = [];
  for (const field of responseFields) {
    if (!version.changedFields.includes(field)) continue;
    if (isFeeField(field)) {
      if (lines.some((line) => line.label === t.fee)) continue;
      lines.push({ label: t.fee, before: payloadFee(previous.payload, lang), after: payloadFee(version.payload, lang) });
      continue;
    }
    lines.push({ label: t.fields[field], before: valueText(field, previous.payload, lang), after: valueText(field, version.payload, lang) });
  }
  return lines;
}

export const feeInclusions = [
  "trade_test",
  "medical_check",
  "visa_and_permit_fees",
  "flights",
  "first_month_accommodation",
  "pre_departure_training",
  "insurance",
] as const;
export type FeeInclusion = (typeof feeInclusions)[number];
// English, for lib/validation/response.ts, which re-exports it; the pipeline reads responseLabels(lang).feeInclusions.
export const feeInclusionLabels: Record<FeeInclusion, string> = responseLabels("en").feeInclusions;
// The skills and fee terms a partner added beside its response (public.response_terms), as label and text. With
// every=false only the stated ones are returned (the response page); with every=true each label comes back, "Not stated"
// when the partner left it out, so a comparison lines every partner up on the same rows.
export type TermsLike = {
  languageCode: string | null;
  languageLevel: string | null;
  minExperienceYears: number | null;
  certificates: string | null;
  feeIncludes: readonly string[];
  guaranteeDays: number | null;
  leadTimeWeeks: number | null;
  assignmentWeeks: number | null;
};

export function termsLines(
  terms: TermsLike | undefined,
  languageName: (code: string) => string,
  every: boolean,
  lang: Locale,
): (readonly [string, string])[] {
  const labels = responseLabels(lang);
  const t = labels.terms;
  const inclusions: Readonly<Record<string, string>> = labels.feeInclusions;
  const lines: (readonly [string, string | null])[] = [
    [
      t.feeIncludes,
      terms && terms.feeIncludes.length > 0 ? terms.feeIncludes.map((item) => inclusions[item] ?? item).join(labels.listSeparator) : null,
    ],
    [t.guarantee, terms?.guaranteeDays == null ? null : terms.guaranteeDays === 0 ? t.noGuarantee : t.freeReplacement(terms.guaranteeDays)],
    [t.assignment, terms?.assignmentWeeks == null ? null : t.weeks(terms.assignmentWeeks)],
    [t.leadTime, terms?.leadTimeWeeks == null ? null : t.weeksToArrival(terms.leadTimeWeeks)],
    [
      t.language,
      terms?.languageCode
        ? terms.languageLevel
          ? t.languageAtLeast(languageName(terms.languageCode), terms.languageLevel)
          : languageName(terms.languageCode)
        : null,
    ],
    [t.experienceAtLeast, terms?.minExperienceYears == null ? null : requirementLabels(lang).years(terms.minExperienceYears)],
    [t.certificates, terms?.certificates ?? null],
  ];
  return lines.flatMap(([label, text]) => (text !== null ? [[label, text] as const] : every ? [[label, labels.notStated] as const] : []));
}
