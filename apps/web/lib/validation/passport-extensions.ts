import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { employmentTypes } from "@/lib/validation/job";
import { CONTROL_CHARACTER, countryCodeSchema, todayUtc } from "@/lib/validation/passport";

// The lengths and the first year mirror the table constraints of the passport extensions (FR-Q4); the list limits are
// settings the forms read through getPassportLimits, and the database stays the authority.
const MIN_TEXT_LENGTH = 2;
const MAX_TEXT_LENGTH = 120;
export const FIRST_TRAINING_YEAR = 1960;

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

type Messages = ReturnType<typeof passportValidationMessages>;

function requiredText(t: Messages, field: keyof Messages["enter"]) {
  const label = t.fields[field];
  return z
    .string({ error: t.enter[field] })
    .trim()
    .min(1, { error: t.enter[field] })
    .min(MIN_TEXT_LENGTH, { error: t.tooShort(label, MIN_TEXT_LENGTH) })
    .max(MAX_TEXT_LENGTH, { error: t.tooLong(label, MAX_TEXT_LENGTH) })
    .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.oneLine(label) });
}

function optionalText(t: Messages, field: keyof Messages["fields"]) {
  const label = t.fields[field];
  return z
    .string()
    .trim()
    .max(MAX_TEXT_LENGTH, { error: t.tooLong(label, MAX_TEXT_LENGTH) })
    .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.oneLine(label) });
}

// today is a UTC date, YYYY-MM-DD: the year completed and the start month may not lie after it.
export function trainingFormSchema(lang: Locale, today: string = todayUtc()) {
  const t = passportValidationMessages(lang);
  const lastYear = Number(today.slice(0, 4));
  const yearMessage = t.trainingYear(FIRST_TRAINING_YEAR, lastYear);
  return z.object({
    course: requiredText(t, "course"),
    provider: optionalText(t, "provider"),
    yearCompleted: z
      .string({ error: yearMessage })
      .trim()
      .refine((value) => /^\d{4}$/.test(value) && Number(value) >= FIRST_TRAINING_YEAR && Number(value) <= lastYear, {
        error: yearMessage,
      }),
  });
}

export function trainingSchema(lang: Locale, today?: string) {
  return trainingFormSchema(lang, today).transform(({ course, provider, yearCompleted }) => ({
    course,
    provider: provider === "" ? null : provider,
    yearCompleted: Number(yearCompleted),
  }));
}
export type TrainingInput = z.input<ReturnType<typeof trainingFormSchema>>;

// Education mirrors worker_education: an end year may lie up to six years ahead (an expected graduation), a start year
// not after this year, and both are optional.
export const FIRST_EDUCATION_YEAR = 1950;
const EDUCATION_YEARS_AHEAD = 6;

export function educationFormSchema(lang: Locale, today: string = todayUtc()) {
  const t = passportValidationMessages(lang);
  const thisYear = Number(today.slice(0, 4));
  const year = (last: number) => {
    const message = t.educationYear(FIRST_EDUCATION_YEAR, last);
    return z
      .string()
      .trim()
      .refine((value) => value === "" || (/^\d{4}$/.test(value) && Number(value) >= FIRST_EDUCATION_YEAR && Number(value) <= last), {
        error: message,
      });
  };
  return z
    .object({
      institution: requiredText(t, "institution").max(160, { error: t.tooLong(t.fields.institution, 160) }),
      qualification: requiredText(t, "qualification"),
      fieldOfStudy: optionalText(t, "fieldOfStudy"),
      startYear: year(thisYear),
      endYear: year(thisYear + EDUCATION_YEARS_AHEAD),
    })
    .refine((value) => value.startYear === "" || value.endYear === "" || Number(value.endYear) >= Number(value.startYear), {
      error: t.endYearBeforeStart,
      path: ["endYear"],
    });
}

export function educationSchema(lang: Locale, today?: string) {
  return educationFormSchema(lang, today).transform(({ institution, qualification, fieldOfStudy, startYear, endYear }) => ({
    institution,
    qualification,
    fieldOfStudy: fieldOfStudy === "" ? null : fieldOfStudy,
    startYear: startYear === "" ? null : Number(startYear),
    endYear: endYear === "" ? null : Number(endYear),
  }));
}
export type EducationInput = z.input<ReturnType<typeof educationFormSchema>>;

// Months are entered as YYYY-MM and stored as the first day of the month. "I still work here" or an empty end month
// means the candidate still works there.
export function employmentFormSchema(lang: Locale, today: string = todayUtc()) {
  const t = passportValidationMessages(lang);
  const thisMonth = today.slice(0, 7);
  return z
    .object({
      role: requiredText(t, "role"),
      employerName: optionalText(t, "employerName"),
      country: countryCodeSchema(lang),
      fromMonth: z.string().trim(),
      toMonth: z.string().trim(),
      current: z.boolean(),
    })
    .check((context) => {
      const { fromMonth, toMonth, current } = context.value;
      const fromValid = MONTH_PATTERN.test(fromMonth);
      const fromMessage = !fromValid ? t.month : fromMonth > thisMonth ? t.startMonthFuture : null;
      if (fromMessage) context.issues.push({ code: "custom", input: fromMonth, path: ["fromMonth"], message: fromMessage });
      if (current || toMonth === "") return;
      const toMessage = !MONTH_PATTERN.test(toMonth) ? t.month : fromValid && toMonth < fromMonth ? t.endMonthBeforeStart : null;
      if (toMessage) context.issues.push({ code: "custom", input: toMonth, path: ["toMonth"], message: toMessage });
    });
}

export function employmentSchema(lang: Locale, today?: string) {
  return employmentFormSchema(lang, today).transform(({ role, employerName, country, fromMonth, toMonth, current }) => ({
    role,
    employerName: employerName === "" ? null : employerName,
    country,
    fromMonth: `${fromMonth}-01`,
    toMonth: current || toMonth === "" ? null : `${toMonth}-01`,
  }));
}
export type EmploymentInput = z.input<ReturnType<typeof employmentFormSchema>>;

export const industryCodeSchema = z.string().regex(/^[A-Z]$/);
export const preferredIndustrySchema = byLang((lang) => {
  const message = passportValidationMessages(lang).chooseIndustry;
  return z.object({
    industry: z.string({ error: message }).trim().toUpperCase().regex(/^[A-Z]$/, { error: message }),
  });
});
export type PreferredIndustryInput = z.input<ReturnType<typeof preferredIndustrySchema>>;

export const preferredEmploymentTypeFormSchema = byLang((lang) => {
  const message = passportValidationMessages(lang).chooseEmploymentType;
  return z.object({
    employmentType: z.string({ error: message }).refine((value) => employmentTypes.some((type) => type === value), { error: message }),
  });
});
export const employmentTypeSchema = byLang((lang) => z.enum(employmentTypes, { error: passportValidationMessages(lang).chooseEmploymentType }));
export const preferredEmploymentTypeSchema = byLang((lang) => z.object({ employmentType: employmentTypeSchema(lang) }));
export type PreferredEmploymentTypeInput = z.input<ReturnType<typeof preferredEmploymentTypeFormSchema>>;
