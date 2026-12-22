import * as z from "zod";
import { type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { statementSchema } from "@/lib/validation/admin";

// The staff review of a recruitment or staffing company (FR-J1, FR-J4; DATA_MODEL.md section 5).
export const reviewStatusSchema = z.enum(["onboarding", "pending_review", "info_requested", "listed", "re_review", "declined"]);

export type ReviewStatus = z.infer<typeof reviewStatusSchema>;

// The steps staff may reopen with a request for information (organizations.info_step), with their places in the step
// indicator of partner onboarding (Company, Where you serve, What you offer, Commitments, Security, Ready): where_you_serve
// reopens both pages of the workforce profile. The licences are no onboarding step (they are optional before submission and
// kept on the workforce profile), so a request about them reopens none.
export const infoStepSchema = z.enum(["company", "where_you_serve", "commitments", "licences"]);

export type InfoStep = z.infer<typeof infoStepSchema>;

export const infoStepIndexes = { company: [0], where_you_serve: [1, 2], commitments: [3], licences: [] } as const satisfies Record<
  InfoStep,
  readonly number[]
>;

// After a request for information (FR-J4 AC7) the partner confirms that it changed what staff asked about, or that nothing
// needs to change, before it submits again: a resubmission of the unchanged profile would only return the same request.
export function resubmitSchema(again: boolean, lang: Locale) {
  const required = partnerReviewMessages(lang).resubmitRequired;
  return z.object({ checked: again ? z.boolean().refine(Boolean, { error: required }) : z.boolean() });
}

export type ResubmitInput = z.input<ReturnType<typeof resubmitSchema>>;

// The organisation is in the staff queue: submitted, and not yet decided.
export function awaitingReview(status: ReviewStatus): status is "pending_review" | "re_review" {
  return status === "pending_review" || status === "re_review";
}

// The organisation may (still or again) be submitted from the Ready step.
export function submittable(status: ReviewStatus): boolean {
  return status === "onboarding" || status === "info_requested";
}

// The review target of decision 7.2, a setting (partner_review_target_working_days); one working day when it is unset.
export function parseReviewTarget(value: string | undefined): number {
  const parsed = z.coerce.number().int().min(1).max(30).safeParse(value);
  return parsed.success ? parsed.data : 1;
}

// The staff decisions on a partner in the queue (FR-J4 AC3), as admin_decide_partner names them.
export const partnerDecisionSchema = z.enum(["approve", "request_info", "decline"]);

export type PartnerDecision = z.infer<typeof partnerDecisionSchema>;

// The statement of reasons (10 to 2,000 characters, as the database checks it) and, for a request for information, the
// step it reopens; the other decisions leave the step empty.
export function decisionFormSchema(decision: PartnerDecision, lang: string) {
  const chooseStep = partnerReviewMessages(lang).chooseStep;
  return z.object({
    reason: statementSchema(lang),
    infoStep: decision === "request_info" ? infoStepSchema.or(z.literal("")).refine((step) => step !== "", chooseStep) : z.literal(""),
  });
}

export type DecisionForm = { reason: string; infoStep: InfoStep | "" };

export const decisionInputSchema = byLang((lang) =>
  z
    .object({
      organizationId: z.uuid(),
      decision: partnerDecisionSchema,
      reason: statementSchema(lang),
      infoStep: infoStepSchema.nullable(),
    })
    .refine((value) => (value.decision === "request_info") === (value.infoStep !== null), {
      path: ["infoStep"],
      message: partnerReviewMessages(lang).chooseStep,
    }),
);

export type DecisionInput = z.input<ReturnType<typeof decisionInputSchema>>;

// What staff tick before they decide (FR-J4 AC2), named in partnerReviewControlMessages; a reminder on the page, not stored.
export const STAFF_REVIEW_CHECKS = ["legalEntity", "website", "licences"] as const;

// Approve and list needs every point ticked: the index of the first point that is not, or null when all are.
export function firstUncheckedPoint(checked: readonly boolean[]): number | null {
  const index = STAFF_REVIEW_CHECKS.findIndex((_check, position) => !checked[position]);
  return index === -1 ? null : index;
}

// Whether the review target of a partner in the queue has passed (decision 7.2).
export function reviewOverdue(dueAt: string | null, now: Date): boolean {
  return dueAt !== null && new Date(dueAt).getTime() < now.getTime();
}

// The page of the queue after a cursor: the submission time and id of the last row shown, as one query value
// ("<iso time>_<uuid>").
export const queueCursorSchema = z
  .string()
  .transform((value, context) => {
    const at = value.slice(0, value.lastIndexOf("_"));
    const id = value.slice(value.lastIndexOf("_") + 1);
    const parsed = z.object({ at: z.iso.datetime({ offset: true }), id: z.uuid() }).safeParse({ at, id });
    if (!parsed.success) {
      context.addIssue({ code: "custom", message: "Not a cursor" });
      return z.NEVER;
    }
    return parsed.data;
  });

export type QueueCursor = { at: string; id: string };

export function queueCursorParam(cursor: QueueCursor): string {
  return `${cursor.at}_${cursor.id}`;
}
