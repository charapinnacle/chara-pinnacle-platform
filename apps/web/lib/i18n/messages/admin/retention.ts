import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/admin/retention.lt";
import ar from "#translations/admin/retention.ar";
import pl from "#translations/admin/retention.pl";
import cs from "#translations/admin/retention.cs";
import de from "#translations/admin/retention.de";

// The retention periods of the console (FR-S3 AC10): the page, the list, the change dialog, the period in days and months,
// the field error and the refusals of the save. The names and descriptions of the periods are in retention-policies.ts.
export const en = {
  intro:
    "Data older than its period is deleted by the daily retention run. A change applies from the next run and is recorded with the old and new period and your reason.",
  empty: "No retention periods are set",
  caption: "Retention periods",
  columns: { data: "Data", days: "Days", months: "Months", actions: "Actions" },
  migrationOnly: "Changed by migration only",
  lessThanMonth: "less than 1 month",
  months: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "month", other: "months" })}`,
  period: (days: number, months: string) => `${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} (${months})`,
  change: (label: string) => `Change<sr> ${label}</sr>`,
  failure: "The retention period was not saved",
  nothingChanged: "Nothing was changed. Enter a new period.",
  saved: (label: string) => `${label} is saved`,
  now: (period: string) => `Now ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  shorterWarning: "Records older than the new period are deleted at the next daily retention run and cannot be restored.",
  back: "Back",
  save: "Save period",
  periodInDays: "Period in days",
  daysHint: "A whole number from 1 to 3,650 days (10 years).",
  reviewChange: "Review change",
  errors: {
    reason: "Give a reason of 10 to 500 characters.",
    days: "Enter a whole number of days from 1 to 3,650.",
    notEditable: "This period cannot be changed here.",
  },
};

export const retentionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./retention.lt"),
  ar: () => import("./retention.ar"),
  pl: () => import("./retention.pl"),
  cs: () => import("./retention.cs"),
  de: () => import("./retention.de"),
});
