import { type Locale } from "@/lib/i18n/locale";
import { passportHistoryMessages } from "@/lib/i18n/messages/worker/passport-history";

// The years of an education entry as the passport and the full profile show them.
export function educationYears(
  { startYear, endYear }: { startYear: number | null; endYear: number | null },
  lang: Locale,
): string | null {
  const t = passportHistoryMessages(lang);
  if (startYear && endYear) return t.years(startYear, endYear);
  if (endYear) return String(endYear);
  if (startYear) return t.yearsSince(startYear);
  return null;
}
