import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { documentLabelMessages } from "@/lib/i18n/messages/worker/documents-labels";

const DAY_MS = 86_400_000;
const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * 1024;

// How far ahead an expiring document is flagged, on the passport and the dashboard.
const REMINDER_DAYS = 30;

function utcMs(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

// today and expiresOn are UTC dates, YYYY-MM-DD. A date more than 30 days ahead carries no label.
export function expiryLabel(expiresOn: string | null, today: string, lang: Locale): string | null {
  if (expiresOn === null) return null;
  const t = documentLabelMessages(lang);
  const days = Math.round((utcMs(expiresOn) - utcMs(today)) / DAY_MS);
  if (days < 0) return t.expired;
  if (days === 0) return t.expiresToday;
  if (days > REMINDER_DAYS) return null;
  return t.expiresInDays(days);
}

export function reminderCutoff(today: string): string {
  return new Date(utcMs(today) + REMINDER_DAYS * DAY_MS).toISOString().slice(0, 10);
}

const oneDecimal = byLang((lang) => new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 1, useGrouping: false }));

// 1 MB is 1,048,576 bytes.
export function formatFileSize(bytes: number, lang: Locale): string {
  const t = documentFileMessages(lang);
  if (bytes < KILOBYTE) return t.bytes(String(bytes));
  if (bytes < MEGABYTE) return t.kilobytes(oneDecimal(lang).format(bytes / KILOBYTE));
  return t.megabytes(oneDecimal(lang).format(bytes / MEGABYTE));
}

// A document the candidate can download and, later, share: the scan found nothing wrong, or no vendor scans yet.
export const USABLE_SCAN_STATUSES = ["skipped", "clean"] as const;

export function isUsableScanStatus(scanStatus: string): boolean {
  return (USABLE_SCAN_STATUSES as readonly string[]).includes(scanStatus);
}

// The scan starts a moment after the bytes arrive and the database announces a pending object again from the second
// minute on (private.rescan_pending_documents), so a pending row younger than this is still being checked.
const SCAN_WINDOW_MS = 5 * 60_000;

export function isAwaitingScan(scanStatus: string, createdAt: string, nowMs: number): boolean {
  return scanStatus === "pending" && nowMs - Date.parse(createdAt) < SCAN_WINDOW_MS;
}

// A pending row is either an upload that is being checked, or one that never finished. The database gives a file of the
// wrong type and one the virus scan stopped the same status, so the rejected label names both.
export function documentStatus(scanStatus: string, checking: boolean, lang: Locale): { label: string; usable: boolean } {
  const t = documentLabelMessages(lang);
  if (isUsableScanStatus(scanStatus)) return { label: t.ready, usable: true };
  if (scanStatus === "rejected") return { label: t.rejected, usable: false };
  return { label: checking ? t.checking : t.notFinished, usable: false };
}

// null applications: the count could not be read.
export function shareWarning(applications: number | null, lang: Locale): string | null {
  const t = documentLabelMessages(lang);
  if (applications === null) return t.shareUnknown;
  if (applications === 0) return null;
  return t.sharedWith(applications);
}
