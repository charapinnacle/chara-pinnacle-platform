import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { retentionMessages } from "@/lib/i18n/messages/admin/retention";
import { staffReasonSchemaIn } from "@/lib/validation/admin";

// The retention editor (FR-S3 AC10, NFR-O5). The bounds mirror admin_set_retention_policy, which checks them again: a
// period of 1 to 3,650 days and a reason of 10 to 500 characters.

export const RETENTION_DAYS_MIN = 1;
export const RETENTION_DAYS_MAX = 3650;

export type RetentionPolicy = {
  entity: string;
  label: string;
  description: string;
  days: number;
  editable: boolean;
};

export const retentionFormSchema = byLang((lang) => {
  const message = retentionMessages(lang).errors.days;
  const daysSchema = z
    .string({ error: message })
    .trim()
    .regex(/^\d{1,9}$/, message)
    .refine((value) => Number(value) >= RETENTION_DAYS_MIN && Number(value) <= RETENTION_DAYS_MAX, message);
  return z.object({ days: daysSchema, reason: staffReasonSchemaIn(lang) });
});

export type RetentionForm = z.input<ReturnType<typeof retentionFormSchema>>;

export const retentionInputSchema = byLang((lang) =>
  z.object({
    entity: z.string().regex(/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/).max(64),
    days: z.number().int().min(RETENTION_DAYS_MIN).max(RETENTION_DAYS_MAX),
    reason: staffReasonSchemaIn(lang),
  }),
);

export type RetentionInput = z.input<ReturnType<typeof retentionInputSchema>>;

// A period in days and in months of an average Gregorian year (365.25 / 12 days), to one decimal: 730 days is 24 months.
export function monthsText(days: number, lang: Locale): string {
  const t = retentionMessages(lang);
  return days < 30 ? t.lessThanMonth : t.months(Math.round((days / 30.4375) * 10) / 10);
}

export function periodText(days: number, lang: Locale): string {
  return retentionMessages(lang).period(days, monthsText(days, lang));
}
