import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { partnersWorkforceMessages } from "@/lib/i18n/messages/public/partners-workforce";

// The bounds repeat those of public.search_available_workforce, which stays the authority and refuses again.
const MAX_WORKERS = 100_000;
const MAX_WITHIN_DAYS = 365;

function wholeNumber(max: number, error: string) {
  return z
    .string()
    .trim()
    .regex(/^\d+$/, { error })
    .refine((value) => Number(value) >= 1 && Number(value) <= max, { error });
}

// Who can supply this many workers of one occupation for one destination within so many days (FR-K3 step Search). Every
// field is needed: the question is about one requirement.
export const availableWorkforceSchemaIn = byLang((lang) => {
  const t = partnersWorkforceMessages(lang).errors;
  return z.object({
    occupation: z.string().regex(/^\d{4}$/, { error: t.occupation }),
    destination: z.string().toUpperCase().regex(/^[A-Z]{2}$/, { error: t.destination }),
    workers: wholeNumber(MAX_WORKERS, t.workers),
    within_days: wholeNumber(MAX_WITHIN_DAYS, t.withinDays),
  });
});

export const availableWorkforceSchema = availableWorkforceSchemaIn("en");

export type AvailableWorkforceInput = z.input<typeof availableWorkforceSchema>;

export type WorkforceListing = {
  sourceCountry: string;
  available: string;
  monthlyCapacity: string;
  availableFrom: string;
  confirmedAt: string;
  skills: string | null;
};

export type WorkforceSupplier = {
  id: string;
  slug: string;
  displayName: string;
  recruitmentCompany: boolean;
  supply: string;
  availableNow: string;
  listings: WorkforceListing[];
};

export type AvailableWorkforcePage = { suppliers: WorkforceSupplier[]; nextCursor: string | null };
