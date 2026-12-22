import { applicationStatusLabel, formerCandidate } from "@/lib/applications/presentation";
import type { ApplicantExportRow } from "@/lib/dal/applicant-list";
import { formatIsoDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsActionMessages } from "@/lib/i18n/messages/company/applicants-actions";

// A cell a spreadsheet would read as a formula gets a leading quote; a cell with a comma, a quote or a line break is
// quoted, with the quotes doubled (RFC 4180).
export function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export function applicantsCsv(rows: readonly ApplicantExportRow[], lang: Locale): string {
  const body = rows.map((row) => [
    row.candidateName ?? formerCandidate(lang),
    applicationStatusLabel(row.status, lang),
    formatIsoDate(row.appliedAt),
    String(row.completeness),
    String(row.documents),
  ]);
  return [applicantsActionMessages(lang).csvHeader, ...body].map((line) => line.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
