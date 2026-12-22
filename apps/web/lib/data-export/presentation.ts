import { formatDateTime } from "@/lib/i18n/format";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { dataExportMessages } from "@/lib/i18n/messages/worker/data-export";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import type { StatusTone } from "@/lib/status-tone";

// The states of a request for a copy of the user's data, as list_my_data_exports names them (FR-S3 AC8).
export const exportStates = ["preparing", "ready", "expired", "failed"] as const;
export type ExportState = (typeof exportStates)[number];

export function isExportState(value: string): value is ExportState {
  return (exportStates as readonly string[]).includes(value);
}

export function exportStateLabel(state: ExportState, lang: Locale): string {
  return dataExportMessages(lang).states[state];
}

export const exportStateTones: Record<ExportState, StatusTone> = {
  preparing: "info",
  ready: "success",
  expired: "neutral",
  failed: "danger",
};

// What a refused request says: one in preparation, or the time from which a new one is accepted (the database's hint).
export function requestRefusal(details: string | undefined, hint: string | undefined, lang: Locale): string | null {
  const t = dataExportMessages(lang);
  if (details === "export_pending") return t.pending;
  if (details === "export_recent") {
    return hint && !Number.isNaN(Date.parse(hint)) ? t.nextRequest(formatDateTime(hint, lang)) : t.recent;
  }
  return null;
}

const sizeFormat = byLang((lang) => new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 1 }));

// 2048 -> "2 KB", 5_400_000 -> "5.1 MB".
export function formatSize(bytes: number, lang: Locale): string {
  const t = documentFileMessages(lang);
  if (bytes < 1024) return t.byteCount(bytes);
  if (bytes < 1024 * 1024) return t.kilobytes(sizeFormat(lang).format(bytes / 1024));
  return t.megabytes(sizeFormat(lang).format(bytes / (1024 * 1024)));
}

// The documents a copy lists without their file (still being checked, too large, deleted meanwhile); README.txt and
// documents.json in the zip say why.
export function notIncludedText(count: number, lang: Locale): string {
  return dataExportMessages(lang).notIncluded(count);
}
