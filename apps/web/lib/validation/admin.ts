import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { adminValidationMessages } from "@/lib/i18n/messages/admin/validation";
import { emailSchemaIn } from "@/lib/validation/sign-up";

export type PlatformRole = Database["public"]["Enums"]["platform_role"];

export const ADMIN_PAGE_SIZE = 25;

const platformRoles = ["admin", "verification_reviewer", "trust_safety"] as const satisfies readonly PlatformRole[];

const platformRoleSchema = byLang((lang) => z.enum(platformRoles, { error: adminValidationMessages(lang).chooseRole }));

export const searchTermSchema = byLang((lang) => {
  const t = adminValidationMessages(lang);
  return z.string().trim().min(3, t.searchTooShort).max(100, t.atMost(100));
});

export const searchFormSchema = byLang((lang) => z.object({ term: searchTermSchema(lang) }));

export type SearchForm = z.input<ReturnType<typeof searchFormSchema>>;

export const nameCursorSchema = z.object({ name: z.string().max(200), id: z.uuid() }).nullable();

export type NameCursor = z.infer<typeof nameCursorSchema>;

export const jobCursorSchema = z.object({ at: z.iso.datetime({ offset: true }), id: z.uuid() }).nullable();

export type JobCursor = z.infer<typeof jobCursorSchema>;

export const timeCursorSchema = z.object({ at: z.iso.datetime({ offset: true }), id: z.number().int().positive() }).nullable();

export type TimeCursor = z.infer<typeof timeCursorSchema>;

function reasonSchema(lang: string, max: number) {
  const t = adminValidationMessages(lang);
  return z.string({ error: t.enterReason }).trim().min(10, t.reasonTooShort).max(max, t.reasonTooLong(max));
}

// The statement of reasons of a suspension or a reinstatement; the staff actions of FR-A7 keep their shorter limit.
export const statementSchema = byLang((lang) => reasonSchema(lang, 2000));

export const staffReasonSchemaIn = byLang((lang) => reasonSchema(lang, 500));

export const moderationFormSchemaIn = byLang((lang) => z.object({ reason: statementSchema(lang) }));

// ponytail: English, for the forms of other parts not yet in every language; removed with the transitional lang defaults.
export const moderationFormSchema = moderationFormSchemaIn("en");

export type ModerationForm = z.input<typeof moderationFormSchema>;

const moderationTargetSchema = z.enum(["user", "organization"]);

export const moderationInputSchema = byLang((lang) =>
  moderationFormSchemaIn(lang).extend({
    target: moderationTargetSchema,
    id: z.uuid(),
    to: z.enum(["suspended", "active"]),
  }),
);

export const jobModerationInputSchema = byLang((lang) => moderationFormSchemaIn(lang).extend({ id: z.uuid(), action: z.enum(["hide", "unhide"]) }));

const userIdSchema = byLang((lang) => z.uuid({ error: adminValidationMessages(lang).invalidUserId }));

const dayPattern = /^\d{4}-\d{2}-\d{2}$/;

function isDay(value: string): boolean {
  const time = Date.parse(`${value}T00:00:00Z`);
  return dayPattern.test(value) && !Number.isNaN(time) && new Date(time).toISOString().startsWith(value);
}

export const auditFilterSchema = byLang((lang) => {
  const t = adminValidationMessages(lang);
  const dayField = z.string().trim().refine((value) => value === "" || isDay(value), t.dateFormat);
  return z
    .object({
      actor: z.string().trim().refine((value) => value === "" || userIdSchema(lang).safeParse(value).success, t.invalidUserId),
      action: z.string().trim().max(100, t.atMost(100)),
      entityType: z.string().trim().max(100, t.atMost(100)),
      entityId: z.string().trim().max(200, t.atMost(200)),
      from: dayField,
      to: dayField,
    })
    .refine((value) => value.from === "" || value.to === "" || value.from <= value.to, {
      path: ["from"],
      error: t.startAfterEnd,
    });
});

export type AuditFilterForm = z.input<ReturnType<typeof auditFilterSchema>>;
export type AuditFilter = z.output<ReturnType<typeof auditFilterSchema>>;

const MAX_RANGE_DAYS = 366;

// The default range of the statistics: the last 30 days, today included, as UTC days.
export function lastThirtyDays(now = new Date()): { from: string; to: string } {
  const start = new Date(now);
  start.setUTCDate(start.getUTCDate() - 29);
  return { from: start.toISOString().slice(0, 10), to: now.toISOString().slice(0, 10) };
}

// The first day of the month five months back to today: six calendar months, the default of the partner network counts.
export function lastSixMonths(now = new Date()): { from: string; to: string } {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));
  return { from: start.toISOString().slice(0, 10), to: now.toISOString().slice(0, 10) };
}

function rangeObject(lang: string) {
  const t = adminValidationMessages(lang);
  const dayString = z.string().refine(isDay, t.dateFormat);
  return z.object({ from: dayString, to: dayString });
}

function checkRange(lang: string) {
  const t = adminValidationMessages(lang);
  return (value: { from: string; to: string }, ctx: z.RefinementCtx): void => {
    const days = (Date.parse(value.to) - Date.parse(value.from)) / 86_400_000 + 1;
    if (days < 1) ctx.addIssue({ code: "custom", path: ["from"], message: t.startAfterEnd });
    else if (days > MAX_RANGE_DAYS) ctx.addIssue({ code: "custom", path: ["to"], message: t.atMostDays(MAX_RANGE_DAYS) });
  };
}

export const rangeSchema = byLang((lang) => rangeObject(lang).superRefine(checkRange(lang)));

export const networkPeriods = ["week", "month", "quarter", "year"] as const;

export const networkStatisticsSchema = byLang((lang) => {
  const t = adminValidationMessages(lang);
  return rangeObject(lang)
    .extend({ period: z.enum(networkPeriods, { error: t.choosePeriod }) })
    .superRefine(checkRange(lang))
    .refine((value) => value.to <= new Date().toISOString().slice(0, 10), { path: ["to"], error: t.endAfterToday });
});

export type NetworkStatisticsForm = z.input<ReturnType<typeof networkStatisticsSchema>>;
export type NetworkStatisticsQuery = z.output<ReturnType<typeof networkStatisticsSchema>>;

export const legalDocumentSchema = byLang((lang) => {
  const t = adminValidationMessages(lang);
  return z.object({
    slug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, t.slugFormat)
      .min(3, t.atLeast(3))
      .max(60, t.atMost(60)),
    title: z.string().trim().min(3, t.titleLength).max(200, t.titleLength),
    body: z
      .string()
      .refine((value) => value.trim() !== "", t.enterBody)
      .refine((value) => value.length <= 200_000, t.bodyTooLong),
    changeSummary: z.string().trim().min(10, t.changeSummaryLength).max(1000, t.changeSummaryLength),
    isDraft: z.boolean(),
  });
});

export type LegalDocumentForm = z.input<ReturnType<typeof legalDocumentSchema>>;

export const grantFormSchema = byLang((lang) =>
  z.object({
    email: emailSchemaIn(lang),
    role: z.string().pipe(platformRoleSchema(lang)),
    reason: staffReasonSchemaIn(lang),
  }),
);

export type GrantForm = z.input<ReturnType<typeof grantFormSchema>>;
export type GrantOutput = z.output<ReturnType<typeof grantFormSchema>>;

export const revokeFormSchema = byLang((lang) => z.object({ reason: staffReasonSchemaIn(lang) }));

export const revokeInputSchema = byLang((lang) => revokeFormSchema(lang).extend({ userId: z.uuid(), role: platformRoleSchema(lang) }));

export const mfaResetFormSchema = byLang((lang) => {
  const t = adminValidationMessages(lang);
  return z.object({
    userId: userIdSchema(lang),
    identityChecked: z.boolean().refine((checked) => checked, t.confirmIdentity),
    reason: staffReasonSchemaIn(lang),
  });
});

export type MfaResetForm = z.input<ReturnType<typeof mfaResetFormSchema>>;
