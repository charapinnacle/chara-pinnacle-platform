import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";

export function DateText({ date, lang }: { date: Date; lang: Locale }) {
  return <time dateTime={date.toISOString()}>{formatDate(date.toISOString(), lang)}</time>;
}
