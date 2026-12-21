import type { Database } from "@chara-pinnacle/db-types";
import { formatDate } from "@/lib/i18n/format";
import { defaultLocale, intlLocale, locales, type Locale } from "@/lib/i18n/locale";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { jobPresentationMessages } from "@/lib/i18n/messages/public/jobs-presentation";
import type { StatusTone } from "@/lib/status-tone";

type Enums = Database["public"]["Enums"];

type JobStatus = Enums["job_status"];
type JobModerationState = Enums["job_moderation_state"];

// The names of the statuses and of the moderation states in the language of the page; statusLabels and moderationLabels
// are the English names.
export function jobStatusLabels(lang: string): Readonly<Record<JobStatus, string>> {
  return jobPresentationMessages(lang).status;
}

export function jobModerationLabels(lang: string): Readonly<Record<JobModerationState, string>> {
  return jobPresentationMessages(lang).moderation;
}

export const statusLabels: Readonly<Record<JobStatus, string>> = jobStatusLabels(defaultLocale);

export const moderationLabels: Readonly<Record<JobModerationState, string>> = jobModerationLabels(defaultLocale);

export const moderationTones = { visible: "success", hidden: "danger", org_suspended: "danger" } as const satisfies Record<JobModerationState, StatusTone>;

// The tone of the status text of jobStatusText: a hidden vacancy is danger, an open one success, a paused one warning.
export function jobStatusTone(status: JobStatus, moderationState: JobModerationState): StatusTone {
  if (moderationState !== "visible") return "danger";
  if (status === "open") return "success";
  return status === "paused" ? "warning" : "neutral";
}

export function isJobStatus(value: unknown): value is JobStatus {
  return typeof value === "string" && Object.hasOwn(statusLabels, value);
}

// A vacancy hidden by moderation is not public whatever its status.
export function jobStatusText(status: JobStatus, moderationState: JobModerationState, lang: Locale): string {
  const t = jobPresentationMessages(lang);
  if (moderationState === "hidden") return t.hiddenByModeration;
  if (moderationState !== "visible") return t.hiddenNotPublic;
  return status === "open" ? t.status.open : t.notPublic(t.status[status]);
}

// status_changed_at of a draft is its creation time, so a draft shows the creation date.
export function jobDateText(job: { status: JobStatus; createdAt: string; statusChangedAt: string }, lang: Locale): string {
  const t = jobPresentationMessages(lang);
  return job.status === "draft" ? t.created(formatDate(job.createdAt, lang)) : t.statusChanged(formatDate(job.statusChangedAt, lang));
}

const amountFormats = Object.fromEntries(
  locales.map((lang) => [lang, new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 2 })]),
) as Record<Locale, Intl.NumberFormat>;

type Salary = {
  salaryMin: number | null;
  salaryMax: number | null;
  salaryCurrency: string | null;
  salaryPeriod: Enums["salary_period"] | null;
};

// No conversion between currencies or periods: the salary is shown as the employer entered it.
export function formatSalary(
  { salaryMin, salaryMax, salaryCurrency, salaryPeriod }: Salary,
  lang: Locale,
): string | null {
  if ((salaryMin === null && salaryMax === null) || !salaryCurrency || !salaryPeriod) return null;
  const t = jobPresentationMessages(lang);
  const amount = (value: number) => amountFormats[lang].format(value);
  const money = (value: number) => `${salaryCurrency} ${amount(value)}`;
  const period = jobFieldMessages(lang).salaryPeriodsInline[salaryPeriod];
  if (salaryMin !== null && salaryMax !== null) {
    const range = salaryMin === salaryMax ? money(salaryMin) : t.salaryRange(money(salaryMin), amount(salaryMax));
    return t.salaryWithPeriod(range, period);
  }
  return salaryMin !== null ? t.salaryFrom(money(salaryMin), period) : t.salaryUpTo(money(salaryMax ?? 0), period);
}

// A vacancy that states no requirement shows nothing, so the page never suggests a requirement the employer did not set.
export function formatRequiredExperience(years: number | null, lang: Locale): string | null {
  if (years === null) return null;
  const t = jobPresentationMessages(lang);
  return years === 0 ? t.noExperienceRequired : t.atLeastExperience(years);
}

// The employer's website as a link target: only http and https are linked, and an address with a user name or password
// is not (the label shows the host only, so it would hide where the link really goes). Whatever the table let through,
// the rest is shown as nothing.
export function publicWebsite(value: string | null): { href: string; label: string } | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const linkable = (url.protocol === "http:" || url.protocol === "https:") && !url.username && !url.password;
    return linkable ? { href: url.href, label: url.host } : null;
  } catch {
    return null;
  }
}
