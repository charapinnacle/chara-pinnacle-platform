import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { contentPathFrom, vacancyIdFrom } from "@/lib/reports/target";
import { moderationFormSchema } from "@/lib/validation/admin";
import type { StatusTone } from "@/lib/status-tone";
import { characters } from "@/lib/utils";
import { emailSchemaIn } from "@/lib/validation/sign-up";
import { BRAND_NAME } from "@/lib/brand";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { reportMessages } from "@/lib/i18n/messages/reports/report";

type Enums = Database["public"]["Enums"];

const DETAILS_MIN_CHARS = 20;
export const DETAILS_MAX_CHARS = 2000;

// ponytail: the English names for the admin console until it reads its own (lib/i18n/messages/admin/reports.ts).
const english = reportMessages("en");
// The categories of a report; the last four of the labels belong to complaints only.
const reportCategories = [
  "illegal_content",
  "misleading_or_fraud",
  "discrimination",
  "fee_demanded_from_worker",
  "harassment",
  "privacy_violation",
  "other",
] as const satisfies readonly Enums["report_category"][];

export function reportCategoryOptions(lang: Locale): { value: (typeof reportCategories)[number]; label: string }[] {
  const labels = reportMessages(lang).categories;
  return reportCategories.map((value) => ({ value, label: labels[value] }));
}

export const FEE_DEMAND = "fee_demanded_from_worker" satisfies Enums["report_category"];

// On a partner profile, a submission and a contact request the fee category says what a worker experienced (FR-J3 AC8);
// elsewhere it keeps its Phase 1 label.
export function reportCategoryOptionsFor(type: Enums["report_target_type"], lang: Locale) {
  const options = reportCategoryOptions(lang);
  if (type !== "partner_profile" && type !== "candidate_submission" && type !== "contact_request") return options;
  const label = reportMessages(lang).feeAskedByCompany;
  return options.map((option) => (option.value === FEE_DEMAND ? { value: option.value, label } : option));
}

export const reportStatusLabels = english.statuses satisfies Record<Enums["report_status"], string>;

// The tone of a status in a list; the label always says it in words.
export const reportStatusTones = {
  new: "info",
  in_review: "warning",
  actioned: "success",
  dismissed: "neutral",
} as const satisfies Record<Enums["report_status"], StatusTone>;

export const reportTargetLabels = english.targets satisfies Record<Enums["report_target_type"], string>;

// What the report form takes; a complaint has a form of its own (lib/validation/complaint.ts).
export const reportTargetTypes = [
  "job",
  "company",
  "profile",
  "content",
  "partner_profile",
  "requirement",
  "partner_response",
  "candidate_submission",
  "message",
  "contact_request",
] as const satisfies readonly Enums["report_target_type"][];

// The items of the job order network (V57): reported by a participant only, from the page of the item.
export const reportItemTypes = ["requirement", "partner_response", "candidate_submission"] as const satisfies readonly Enums["report_target_type"][];

export type ReportItemType = (typeof reportItemTypes)[number];

export function isReportItem(type: Enums["report_target_type"]): type is ReportItemType {
  return (reportItemTypes as readonly string[]).includes(type);
}

// What only a signed-in participant reports, from the page of the item: the items above, a message of a conversation
// (V66) and a contact request, reported by the worker it was sent to (V73).
export type ParticipantReportType = ReportItemType | "message" | "contact_request";

export function isParticipantReport(type: Enums["report_target_type"]): type is ParticipantReportType {
  return type === "message" || type === "contact_request" || isReportItem(type);
}

// The category a report link may preselect (?category=), for example "Report a fee demand"; anything else selects none.
export const reportCategorySchema = z.enum(reportCategories);

// The fields every report form has. The address is only asked of a visitor, and the link only when the target is not
// already known.
const reportSchemas = byLang((lang) => {
  const t = reportMessages(lang);
  const email = emailSchemaIn(lang);
  const commonFields = {
    category: z.string({ error: t.chooseCategory }).pipe(z.enum(reportCategories, { error: t.chooseCategory })),
    details: z
      .string({ error: t.describe })
      .trim()
      .refine((value) => characters(value) >= DETAILS_MIN_CHARS, { error: t.describeMore(DETAILS_MIN_CHARS) })
      .refine((value) => characters(value) <= DETAILS_MAX_CHARS, { error: t.useAtMost(DETAILS_MAX_CHARS) }),
    email: z
      .string()
      .trim()
      .refine((value) => value === "" || email.safeParse(value).success, { error: errorMessages(lang).invalidEmail }),
    goodFaith: z.boolean().refine((value) => value, { error: t.confirmGoodFaith }),
  };
  return {
    vacancyLink: t.vacancyLink(BRAND_NAME),
    pageLink: t.pageLink(BRAND_NAME),
    vacancy: z.object({
      ...commonFields,
      link: z.string().trim().refine((value) => vacancyIdFrom(value) !== null, { error: t.vacancyLink(BRAND_NAME) }),
    }),
    content: z.object({
      ...commonFields,
      link: z.string().trim().refine((value) => contentPathFrom(value) !== null, { error: t.pageLink(BRAND_NAME) }),
    }),
    // A form whose target is known has no link to check.
    known: z.object({ ...commonFields, link: z.string() }),
    // What the Server Action receives: the kind, the target (the vacancy for a vacancy or a company, the application for a
    // profile, a path for a page) and the fields of the form. The action resolves the link itself, so a form cannot send a
    // target it did not parse.
    input: z.object({ type: z.enum(reportTargetTypes), target: z.string().trim().min(1).max(2048), ...commonFields }),
  };
});

export function reportLinkError(type: Enums["report_target_type"], lang: Locale): string {
  const schemas = reportSchemas(lang);
  return type === "content" ? schemas.pageLink : schemas.vacancyLink;
}

export type ReportFormInput = z.input<ReturnType<typeof reportSchemas>["known"]>;

export function reportFormSchemaFor(type: Enums["report_target_type"], targetKnown: boolean, lang: Locale) {
  const schemas = reportSchemas(lang);
  if (targetKnown) return schemas.known;
  return type === "content" ? schemas.content : schemas.vacancy;
}

export const reportInputSchema = (lang: Locale) => reportSchemas(lang).input;

export type ReportInput = z.input<ReturnType<typeof reportInputSchema>>;

export const reportReferenceSchema = z.object({ reference: z.string().regex(/^R-\d{6,}$/), is_duplicate: z.boolean() });

export const reportIdSchema = z.number().int().positive();

// The cursor of the list of a reporter's own reports, as the address carries it (afterAt and afterId).
export const reportCursorSchema = z.object({ at: z.iso.datetime({ offset: true }), id: z.coerce.number().int().positive() });

// Every move of a report takes the statement of reasons of every administrative action. The reason of a closing is also
// the note that a signed-in reporter reads.
export const reportMoveInputSchema = moderationFormSchema.extend({
  id: reportIdSchema,
  status: z.enum(["in_review", "actioned", "dismissed"] as const satisfies readonly Enums["report_status"][]),
});

export type ReportMoveInput = z.input<typeof reportMoveInputSchema>;

export const reportListStatuses = ["open", "new", "in_review", "actioned", "dismissed", "all"] as const;

export const reportListFilterSchema = z.object({
  status: z.enum(reportListStatuses).catch("open"),
  type: z.enum([...reportTargetTypes, "complaint"]).optional().catch(undefined),
});

export type ReportListFilter = z.output<typeof reportListFilterSchema>;

// The page of the open queue after a cursor: the priority, due time and id of the last row shown, as one query value
// ("<priority>_<iso time>_<id>"). A closed list pages on the id alone ("<id>").
export type ReportQueueCursor = { priority: number; dueAt: string; id: number } | { id: number };

const cursorId = z.string().regex(/^\d{1,15}$/).transform(Number);

export const reportQueueCursorSchema = z.string().transform((value, context): ReportQueueCursor => {
  const parts = value.split("_");
  const parsed =
    parts.length === 3
      ? z
          .object({ priority: z.string().regex(/^[1-9]$/).transform(Number), dueAt: z.iso.datetime({ offset: true }), id: cursorId })
          .safeParse({ priority: parts[0], dueAt: parts[1], id: parts[2] })
      : z.object({ id: cursorId }).safeParse({ id: parts.length === 1 ? parts[0] : "" });
  if (!parsed.success) {
    context.addIssue({ code: "custom", message: "Not a cursor" });
    return z.NEVER;
  }
  return parsed.data;
});

export function reportQueueCursorParam(cursor: ReportQueueCursor): string {
  return "priority" in cursor ? `${cursor.priority}_${cursor.dueAt}_${cursor.id}` : String(cursor.id);
}

export function isFeeDemand(category: string): boolean {
  return category === FEE_DEMAND;
}

// The decisions of FR-S1 on an open report (moderation_decide): hide the item, suspend its organisation, or dismiss. The
// reasons are the statement of reasons sent to the affected party and the note a signed-in reporter reads.
export const reportDecisionValues = ["hide", "suspend_organization", "dismiss"] as const;

export type ReportDecisionValue = (typeof reportDecisionValues)[number];

export const reportDecisionInputSchema = moderationFormSchema.extend({ id: reportIdSchema, decision: z.enum(reportDecisionValues) });

export type ReportDecisionInput = z.input<typeof reportDecisionInputSchema>;

type DecisionTarget = {
  targetType: Enums["report_target_type"];
  job: { moderationState: Enums["job_moderation_state"] } | null;
  item?: { moderationState: Enums["job_moderation_state"] | null } | null;
  organization: { status: Enums["organization_status"]; moderationState: Enums["job_moderation_state"] | null } | null;
};

// A decision the console offers. A report that asks for what an earlier decision already did (the item is hidden, the
// organisation suspended) is closed actioned with the same decision, which the database records without acting again.
export type ReportDecisionOption = "hide" | "hide_in_effect" | "suspend_organization" | "suspend_in_effect" | "dismiss";

export const decisionOfOption = {
  hide: "hide",
  hide_in_effect: "hide",
  suspend_organization: "suspend_organization",
  suspend_in_effect: "suspend_organization",
  dismiss: "dismiss",
} as const satisfies Record<ReportDecisionOption, ReportDecisionValue>;

// What the console offers for the target of a report, as the database allows it: a vacancy, partner profile, job order,
// response, submission, message or contact request can be hidden (or the report closed on a hide in effect), the
// organisation of any of them or of a company suspended (or the report closed on a suspension in effect; a candidate's
// message has no organisation), and every report dismissed. An item hidden with the suspension of its organisation is not
// hidden on its own. A report about a candidate or a page, and a complaint, has nothing on the platform to act on; it is
// closed with a note instead.
export function reportDecisionsFor({ targetType, job, item, organization }: DecisionTarget): ReportDecisionOption[] {
  const decisions: ReportDecisionOption[] = [];
  const itemState =
    targetType === "job"
      ? job?.moderationState
      : targetType === "partner_profile"
        ? organization?.moderationState
        : isParticipantReport(targetType)
          ? item?.moderationState
          : null;
  if (itemState === "visible") decisions.push("hide");
  if (itemState === "hidden") decisions.push("hide_in_effect");
  if (targetType === "job" || targetType === "company" || targetType === "partner_profile" || isParticipantReport(targetType)) {
    if (organization?.status === "active") decisions.push("suspend_organization");
    if (organization?.status === "suspended") decisions.push("suspend_in_effect");
  }
  decisions.push("dismiss");
  return decisions;
}

// The text of a message or a contact request opens only to the administrator who puts its report in review (NFR-C5), so
// such a report is decided only by that administrator, after reading it; the database refuses otherwise (not_in_review).
export function decidedAfterReading(targetType: Enums["report_target_type"]): boolean {
  return targetType === "message" || targetType === "contact_request";
}

export function closesWithNote(targetType: Enums["report_target_type"]): boolean {
  return targetType === "profile" || targetType === "content" || targetType === "complaint";
}

// The decision recorded on a closed report, by its moderation action; content_hidden names the kind of item.
export const reportDecisionLabels: Record<string, string> = {
  job_hidden: "Vacancy hidden",
  content_hidden: "Partner profile hidden",
  organization_suspended: "Organisation suspended",
};

// The reference of a report as the database writes it (private.report_reference): R- and the id, six digits at least.
export function reportReference(id: number): string {
  return `R-${String(id).padStart(6, "0")}`;
}
