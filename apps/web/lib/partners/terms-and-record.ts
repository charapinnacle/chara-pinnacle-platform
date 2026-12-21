import * as z from "zod";
import { type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { workforceResponseMessages } from "@/lib/i18n/messages/network/workforce-response";
import { partnersTermsMessages } from "@/lib/i18n/messages/public/partners-terms";
import { feeModelsByKind, feeText, hasAmount, hasCurrency, type FeeModel, type PartnerKind } from "@/lib/responses/presentation";

// A partner's standard terms and track record (public.partner_standard_terms, public.partner_track_records): the fee
// follows the rules of a response for the partner's kind, and every number is optional except the fee model.

export const TERMS_NOTE_MAX = 300;
export const PLACEMENTS_MAX = 1_000_000;
export const COUNTRIES_PLACED_MAX = 50;

const wholeUpTo = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) >= min && Number(value) <= max), { error: message });

export function standardTermsSchema(kind: PartnerKind, lang: Locale) {
  const r = workforceResponseMessages(lang);
  const t = partnersTermsMessages(lang).errors;
  return z
    .object({
      feeModel: z.string({ error: r.feeModelRequired }).refine((value) => (feeModelsByKind[kind] as readonly string[]).includes(value), {
        error: r.feeModelForKind,
      }),
      feeAmount: z.string().trim(),
      feeCurrency: z.string().trim().toUpperCase(),
      guaranteeDays: wholeUpTo(0, 365, r.daysRange),
      minAssignmentWeeks: wholeUpTo(1, 260, r.assignmentWeeksRange),
      note: z
        .string()
        .trim()
        .max(TERMS_NOTE_MAX, { error: t.noteTooLong(TERMS_NOTE_MAX) })
        .refine((value) => !/[\u0000-\u001f\u007f]/.test(value), { error: t.noteCharacters }),
    })
    .check((context) => {
      const value = context.value;
      const issue = (path: string, message: string) =>
        context.issues.push({
          code: "custom",
          input: value,
          path: [path],
          message,
        });
      const model = value.feeModel as FeeModel;
      if (hasAmount(model)) {
        const percent = model === "percent_first_year_salary";
        if (value.feeAmount === "") issue("feeAmount", r.amountRequired);
        else if (!/^\d+(\.\d{1,2})?$/.test(value.feeAmount) || Number(value.feeAmount) <= 0)
          issue("feeAmount", percent ? r.percentRange : r.amountFormat);
        else if (percent && Number(value.feeAmount) > 100) issue("feeAmount", r.percentRange);
        else if (!percent && Number(value.feeAmount) > 9_999_999.99) issue("feeAmount", r.amountTooHigh);
      }
      if (hasCurrency(model) && !/^[A-Z]{3}$/.test(value.feeCurrency)) issue("feeCurrency", r.currencyRequired);
    });
}

export type StandardTermsInput = z.input<ReturnType<typeof standardTermsSchema>>;

export const trackRecordSchemaIn = byLang((lang) => {
  const t = partnersTermsMessages(lang).errors;
  return z.object({
    placementsLastYear: wholeUpTo(0, PLACEMENTS_MAX, t.placements(PLACEMENTS_MAX)),
    countriesPlaced: z.array(z.string().regex(/^[A-Z]{2}$/)).max(COUNTRIES_PLACED_MAX, { error: t.countries(COUNTRIES_PLACED_MAX) }),
  });
});

export const trackRecordSchema = trackRecordSchemaIn("en");

export type TrackRecordInput = z.input<typeof trackRecordSchema>;

export type StandardTerms = {
  feeModel: FeeModel;
  feeAmount: number | null;
  feeCurrency: string | null;
  guaranteeDays: number | null;
  minAssignmentWeeks: number | null;
  note: string | null;
};

export type TrackRecord = {
  placementsLastYear: number | null;
  countriesPlaced: { code: string; name: string }[];
  platformHires: number;
};

// The terms as lines of the public profile: the fee, then the guarantee or the shortest assignment, then the note.
export function standardTermsLines(terms: StandardTerms, lang: Locale): string[] {
  const t = partnersTermsMessages(lang).lines;
  const lines = [feeText(terms.feeModel, terms.feeAmount, terms.feeCurrency, lang)];
  if (terms.guaranteeDays !== null) lines.push(terms.guaranteeDays === 0 ? t.noGuarantee : t.freeReplacement(terms.guaranteeDays));
  if (terms.minAssignmentWeeks !== null) lines.push(t.shortestAssignment(terms.minAssignmentWeeks));
  if (terms.note) lines.push(terms.note);
  return lines;
}

// What the company states of its record; the hires counted on the platform are shown apart from them, and the years in
// business are in the overview ("Operating since").
export function trackRecordLines(record: TrackRecord, lang: Locale): string[] {
  const t = partnersTermsMessages(lang).lines;
  const lines: string[] = [];
  if (record.placementsLastYear !== null) lines.push(t.placed(record.placementsLastYear));
  if (record.countriesPlaced.length > 0) lines.push(t.placedIn(record.countriesPlaced.map((country) => country.name).join(t.listSeparator)));
  return lines;
}
