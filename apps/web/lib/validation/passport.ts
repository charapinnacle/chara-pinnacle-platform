import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";

type Enums = Database["public"]["Enums"];

// The lengths mirror the table constraints. The owner-set values (the skills limit and the date windows) are settings
// the forms read through getPassportLimits; the triggers stay the authority.
const MAX_NAME_LENGTH = 80;
const MAX_HEADLINE_LENGTH = 120;
const MAX_YEARS_EXPERIENCE = 60;
const MAX_SKILL_LENGTH = 50;

const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const satisfies readonly Enums["cefr_level"][];
const availabilityValues = ["now", "from_date", "unavailable"] as const satisfies readonly Enums["worker_availability"][];

export function cefrLevelOptions(lang: Locale) {
  const labels = passportValidationMessages(lang).cefr;
  return cefrLevels.map((value) => ({ value, label: labels[value] }));
}

export function availabilityOptions(lang: Locale) {
  const labels = passportValidationMessages(lang).availability;
  return availabilityValues.map((value) => ({ value, label: labels[value] }));
}

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} '’.-]*$/u;
export const CONTROL_CHARACTER = /[\p{Cc}\p{Zl}\p{Zp}]/u;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function personName(t: { required: string; tooLong: (max: number) => string; pattern: string }) {
  return z
    .string({ error: t.required })
    .trim()
    .min(1, { error: t.required })
    .max(MAX_NAME_LENGTH, { error: t.tooLong(MAX_NAME_LENGTH) })
    .regex(NAME_PATTERN, { error: t.pattern });
}

function headlineText(lang: Locale) {
  const t = passportValidationMessages(lang);
  return z
    .string()
    .trim()
    .max(MAX_HEADLINE_LENGTH, { error: t.headlineTooLong(MAX_HEADLINE_LENGTH) })
    .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.headlineOneLine });
}

function yearsText(lang: Locale) {
  const message = passportValidationMessages(lang).yearsExperience(MAX_YEARS_EXPERIENCE);
  return z
    .string({ error: message })
    .trim()
    .refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) <= MAX_YEARS_EXPERIENCE), { error: message });
}

export const countryCodeSchema = byLang((lang) => {
  const message = passportValidationMessages(lang).chooseCountry;
  return z
    .string({ error: message })
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/, { error: message });
});

export const createPassportSchema = byLang((lang) => {
  const t = passportValidationMessages(lang);
  return z.object({
    firstName: personName(t.firstName),
    lastName: personName(t.lastName),
    country: countryCodeSchema(lang),
  });
});

// Optional; employers see it only on an application the worker sent.
function citySchema(lang: Locale) {
  const t = passportValidationMessages(lang);
  return z
    .string()
    .trim()
    .max(100, { error: t.cityTooLong(100) })
    .refine((value) => !/\p{Cc}/u.test(value), { error: t.cityControl });
}

export const basicsFormSchema = byLang((lang) => createPassportSchema(lang).extend({ headline: headlineText(lang), city: citySchema(lang) }));
export const basicsSchema = byLang((lang) =>
  basicsFormSchema(lang).transform((value) => ({
    ...value,
    headline: value.headline === "" ? null : value.headline,
    city: value.city === "" ? null : value.city,
  })),
);

export const occupationFormSchema = byLang((lang) => {
  const message = passportValidationMessages(lang).chooseOccupation;
  return z.object({
    occupation: z
      .string({ error: message })
      .trim()
      .regex(/^(\d{4})?$/, { error: message }),
  });
});
export const occupationSchema = byLang((lang) =>
  occupationFormSchema(lang).transform(({ occupation }) => ({
    occupation: occupation === "" ? null : occupation,
  })),
);

export type CreatePassportInput = z.input<ReturnType<typeof createPassportSchema>>;
export type BasicsInput = z.input<ReturnType<typeof basicsFormSchema>>;
export type OccupationInput = z.input<ReturnType<typeof occupationFormSchema>>;

const skillTextSchema = byLang((lang) => {
  const t = passportValidationMessages(lang);
  return z
    .string({ error: t.enterSkill })
    .trim()
    .min(1, { error: t.enterSkill })
    .max(MAX_SKILL_LENGTH, { error: t.skillTooLong(MAX_SKILL_LENGTH) })
    .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.skillControl });
});

type SkillResult =
  | { status: "added"; skill: string }
  | { status: "duplicate" }
  | { status: "refused"; message: string };

// A skill already in the list under any letter case is ignored, not refused; the list holds at most max tags.
export function validateSkill(existing: readonly string[], input: string, max: number, lang: Locale): SkillResult {
  const parsed = skillTextSchema(lang).safeParse(input);
  if (!parsed.success) return { status: "refused", message: parsed.error.issues[0].message };
  const key = parsed.data.toLowerCase();
  if (existing.some((skill) => skill.toLowerCase() === key)) return { status: "duplicate" };
  if (existing.length >= max) return { status: "refused", message: passportValidationMessages(lang).skillLimit(max) };
  return { status: "added", skill: parsed.data };
}

export const skillFormSchema = byLang((lang) => z.object({ skill: skillTextSchema(lang) }));
export type SkillInput = z.input<ReturnType<typeof skillFormSchema>>;

function languageCode(lang: Locale) {
  const message = passportValidationMessages(lang).chooseLanguage;
  return z
    .string({ error: message })
    .trim()
    .toLowerCase()
    .regex(/^[a-z]{2}$/, { error: message });
}

export const languageFormSchema = byLang((lang) => {
  const message = passportValidationMessages(lang).chooseLevel;
  return z.object({
    language: languageCode(lang),
    level: z.string({ error: message }).refine((value) => cefrLevels.some((level) => level === value), { error: message }),
  });
});
export const languageSchema = byLang((lang) =>
  z.object({ language: languageCode(lang), level: z.enum(cefrLevels, { error: passportValidationMessages(lang).chooseLevel }) }),
);
export type LanguageInput = z.input<ReturnType<typeof languageFormSchema>>;

export const preferredCountrySchema = byLang((lang) => z.object({ country: countryCodeSchema(lang) }));
export type PreferredCountryInput = z.input<ReturnType<typeof preferredCountrySchema>>;

export const idSchema = z.uuid();
export const codeSchema = z.string().regex(/^[A-Za-z]{2}$/);

export function parseDate(value: string): Date | null {
  if (!DATE_PATTERN.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

// PostgreSQL clamps to the last day of the month (2028-02-29 plus 24 months is 2030-02-28); so does this.
function addMonthsUtc(date: Date, months: number): Date {
  const total = date.getUTCFullYear() * 12 + date.getUTCMonth() + months;
  const year = Math.floor(total / 12);
  const month = total % 12;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay)));
}

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

export function dateWithin(value: string, today: string, months: number): boolean {
  const date = parseDate(value);
  const first = parseDate(today);
  return date !== null && first !== null && date >= first && date <= addMonthsUtc(first, months);
}

type DateWindow = { today?: string; months: number };

// Availability and the date it starts: from_date needs a date, the other values carry none. The empty availability keeps
// the field unset. With a window the form also checks the date from today to months ahead (UTC), except a date that is
// already saved: the database skips the window for it too. The server action passes no window and leaves the range to
// the database.
export function experienceFormSchema(lang: Locale, window?: DateWindow & { saved: string }) {
  const t = passportValidationMessages(lang);
  return z
    .object({
      yearsExperience: yearsText(lang),
      availability: z.enum(["", ...availabilityValues], { error: t.chooseAvailability }),
      availableFrom: z.string().trim(),
    })
    .check((context) => {
      const { availability, availableFrom } = context.value;
      if (availability !== "from_date") return;
      const message =
        parseDate(availableFrom) === null
          ? t.invalidDate
          : window &&
              availableFrom !== window.saved &&
              !dateWithin(availableFrom, window.today ?? todayUtc(), window.months)
            ? t.availableFromWindow(window.months)
            : null;
      if (message) {
        context.issues.push({ code: "custom", input: availableFrom, path: ["availableFrom"], message });
      }
    });
}

export function experienceSchema(lang: Locale) {
  return experienceFormSchema(lang).transform((value) => ({
    yearsExperience: value.yearsExperience === "" ? null : Number(value.yearsExperience),
    availability: value.availability === "" ? null : value.availability,
    availableFrom: value.availability === "from_date" ? value.availableFrom : null,
  }));
}
export type ExperienceInput = z.input<ReturnType<typeof experienceFormSchema>>;

// An authorisation may have no expiry date. One that is given is a date; with a window the form also checks that it is
// not in the past and not more than years ahead, and the server leaves that to the database.
export function authorizationFormSchema(lang: Locale, window?: { today?: string; years: number }) {
  const t = passportValidationMessages(lang);
  return z
    .object({
      country: countryCodeSchema(lang),
      expiresOn: z.string().trim(),
    })
    .check((context) => {
      const { expiresOn } = context.value;
      if (expiresOn === "") return;
      const message =
        parseDate(expiresOn) === null
          ? t.invalidDate
          : window && !dateWithin(expiresOn, window.today ?? todayUtc(), window.years * 12)
            ? t.expiryWindow(window.years)
            : null;
      if (message) context.issues.push({ code: "custom", input: expiresOn, path: ["expiresOn"], message });
    });
}

export function authorizationSchema(lang: Locale) {
  return authorizationFormSchema(lang).transform((value) => ({
    country: value.country,
    expiresOn: value.expiresOn === "" ? null : value.expiresOn,
  }));
}
export type AuthorizationInput = z.input<ReturnType<typeof authorizationFormSchema>>;
