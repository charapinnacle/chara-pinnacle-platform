import * as z from "zod";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { findWorkersCardMessages } from "@/lib/i18n/messages/network/find-workers-card";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { employmentTypes } from "@/lib/validation/job";

// The Find Workers card (FR-Q1): the columns of public.worker_search, which the worker's preview (my_card_preview) and
// the search of V69 return alike. Codes are named through the reference lists by the component; nothing here is a name,
// a contact detail or a document (NFR-S9).
const monthSchema = z.string().regex(/^\d{4}-\d{2}$/);

export const workerCardSchema = z.object({
  card_id: z.uuid(),
  headline: z.string().nullable(),
  occupation_id: z.string().nullable(),
  skills: z.array(z.string()),
  years_experience: z.number().int().nullable(),
  languages: z.array(z.object({ code: z.string(), level: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]) })),
  availability: z.enum(["now", "from_date", "unavailable"]).nullable(),
  available_from: z.string().nullable(),
  current_country: z.string(),
  preferred_countries: z.array(z.string()),
  work_authorization_countries: z.array(z.string()),
  training: z
    .array(z.object({ course: z.string(), provider: z.string().nullable(), year_completed: z.number().int() }))
    .nullable(),
  employment_history: z
    .array(z.object({ role: z.string(), country_code: z.string(), from_month: monthSchema, to_month: monthSchema.nullable() }))
    .nullable(),
  preferred_industries: z.array(z.string()).nullable(),
  preferred_employment_types: z.array(z.enum(employmentTypes)).nullable(),
  updated_at: z.string(),
});

export type WorkerCardData = z.infer<typeof workerCardSchema>;

export function experienceText(years: number | null, lang: Locale): string | null {
  if (years === null) return null;
  const t = findWorkersCardMessages(lang);
  return years === 0 ? t.noExperience : t.yearsOfExperience(years);
}

const monthFormat = byLang((lang) => new Intl.DateTimeFormat(intlLocale(lang), { month: "short", year: "numeric", timeZone: "UTC" }));

// "2020-01" -> "Jan 2020"
export function monthText(month: string, lang: Locale): string {
  return monthFormat(lang).format(new Date(`${month}-01T00:00:00Z`));
}

// "Jan 2020 to Jun 2022", or "since Jan 2020" for the current job.
export function periodText(from: string, to: string | null, lang: Locale): string {
  const t = findWorkersCardMessages(lang);
  return to === null ? t.since(monthText(from, lang)) : t.period(monthText(from, lang), monthText(to, lang));
}

export function employmentTypeText(types: readonly (typeof employmentTypes)[number][], lang: Locale): string {
  const labels = jobFieldMessages(lang).employmentTypes;
  return types.map((type) => labels[type]).join(", ");
}
