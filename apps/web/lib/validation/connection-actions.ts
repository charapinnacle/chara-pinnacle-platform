import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { connectionValidationMessages } from "@/lib/i18n/messages/network/connections-validation";
import { characters } from "@/lib/utils";
import { CONTROL_CHARACTER, LINE_BREAKS_AND_TABS } from "@/lib/validation/job";
import { parseDate, todayUtc } from "@/lib/validation/passport";

// The defaults of the settings inquiry_body_min_chars and inquiry_body_max_chars, and the bounds of request_workforce
// (FR-P2 Data and validation). The database stays the authority.
export const INQUIRY_MIN = 20;
export const INQUIRY_MAX = 2_000;
export const NOTE_MAX = 2_000;
export const QUANTITY_MAX = 10_000;
const CITY_MAX = 100;

const normalized = z.string().transform((value) => value.replace(/\r\n?/g, "\n").trim());
const noControl = (value: string) => !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, ""));

export const inquiryFormSchema = byLang((lang) => {
  const t = connectionValidationMessages(lang);
  return z.object({
    body: normalized
      .refine((value) => characters(value) >= INQUIRY_MIN, { error: t.inquiryTooShort(INQUIRY_MIN) })
      .refine((value) => characters(value) <= INQUIRY_MAX, { error: t.inquiryTooLong(INQUIRY_MAX) })
      .refine(noControl, { error: t.noControlCharacters }),
  });
});

export type InquiryFormInput = z.input<ReturnType<typeof inquiryFormSchema>>;
export type InquiryFormOutput = z.output<ReturnType<typeof inquiryFormSchema>>;

const noteSchema = byLang((lang) => {
  const t = connectionValidationMessages(lang);
  return normalized
    .refine((value) => characters(value) <= NOTE_MAX, { error: t.messageTooLong(NOTE_MAX) })
    .refine(noControl, { error: t.noControlCharacters });
});

// The fields of request_workforce: one occupation, how many workers (1 to 10,000), where and from when (today in UTC or
// later), and an optional message. Numbers stay strings so the form can use the schema as its resolver.
export function workforceRequestFormSchema(lang: Locale, today: string = todayUtc()) {
  const t = connectionValidationMessages(lang);
  return z.object({
    occupation: z.string().trim().regex(/^\d{4}$/, { error: t.selectOccupation }),
    quantity: z
      .string()
      .trim()
      .refine((value) => /^\d{1,5}$/.test(value) && Number(value) >= 1 && Number(value) <= QUANTITY_MAX, {
        error: t.quantityRange(QUANTITY_MAX),
      }),
    destination: z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, { error: t.selectCountry }),
    cityRegion: z
      .string()
      .trim()
      .min(1, { error: t.enterCity })
      .max(CITY_MAX, { error: t.cityTooLong(CITY_MAX) })
      .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.noControlCharacters }),
    startDate: z
      .string()
      .trim()
      .superRefine((value, context) => {
        const message =
          value === "" ? t.enterStartDate : parseDate(value) === null ? t.invalidDate : value < today ? t.startDateInPast : null;
        if (message) context.addIssue({ code: "custom", message });
      }),
    body: noteSchema(lang),
  });
}

export type WorkforceRequestFormInput = z.input<ReturnType<typeof workforceRequestFormSchema>>;
export type WorkforceRequestFormOutput = z.output<ReturnType<typeof workforceRequestFormSchema>>;

export const jobInvitationFormSchema = byLang((lang) =>
  z.object({
    jobId: z.uuid({ error: connectionValidationMessages(lang).selectVacancy }),
    body: noteSchema(lang),
  }),
);

export type JobInvitationFormInput = z.input<ReturnType<typeof jobInvitationFormSchema>>;
export type JobInvitationFormOutput = z.output<ReturnType<typeof jobInvitationFormSchema>>;
