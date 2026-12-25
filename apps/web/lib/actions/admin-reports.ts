"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { getReportedMessage, type ReportedMessage } from "@/lib/dal/admin-reports";
import { requestComplaintFile } from "@/lib/dal/complaint-files";
import { requirePlatformRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { reportsMessages } from "@/lib/i18n/messages/admin/reports";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { jobModerationInputSchema, statementSchema } from "@/lib/validation/admin";
import {
  reportDecisionInputSchema,
  reportIdSchema,
  reportMoveInputSchema,
  type ReportDecisionInput,
  type ReportMoveInput,
} from "@/lib/validation/report";
import { fieldErrors } from "@/lib/validation/sign-up";

type ReportStatus = keyof ReturnType<typeof reportsMessages>["statuses"];

// A report another staff member closed (or moved) first: the database locks the report, so of two simultaneous decisions
// one finds it closed (FR-S1 AC11).
function changed(lang: Locale, status: ReportStatus): AdminResult {
  const t = reportsMessages(lang);
  return { message: t.refusals.changed(t.statuses[status]) };
}

function reportChanged(lang: Locale) {
  return {
    "CHARA_INVALID_STATE:new": changed(lang, "new"),
    "CHARA_INVALID_STATE:in_review": changed(lang, "in_review"),
    "CHARA_INVALID_STATE:actioned": changed(lang, "actioned"),
    "CHARA_INVALID_STATE:dismissed": changed(lang, "dismissed"),
  };
}

function targetChanged(lang: Locale) {
  const t = reportsMessages(lang).refusals;
  return {
    "CHARA_INVALID_STATE:hidden": { message: t.alreadyHidden },
    "CHARA_INVALID_STATE:visible": { message: t.notHidden },
    "CHARA_INVALID_STATE:org_suspended": { message: t.hiddenWithSuspension },
    "CHARA_INVALID_STATE:suspended": { message: t.alreadySuspended },
    "CHARA_INVALID_STATE:active": { message: t.notSuspended },
    "CHARA_FORBIDDEN:release_off": { message: t.partnerProfilesNotLive },
    "CHARA_INVALID_INPUT:decision": { message: t.decisionMismatch },
    "CHARA_INVALID_INPUT:reason": { errors: { reason: t.reasonLength } },
  };
}

// Only Trust & Safety act on a report; the Platform Administrator reads. A move to review takes a reason (FR-F1); a report
// about a candidate or a page is closed with a note, which a signed-in reporter reads.
export async function moveReport(input: ReportMoveInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = reportMoveInputSchema.extend({ reason: statementSchema(lang) }).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { id, status, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const path = adminPath(lang, `reports/${id}`);
  const { error } = await (await adminClient()).rpc("admin_set_report_status", { p_id: id, p_status: status, p_note: reason });
  if (error) {
    return adminRefusal(error, path, {
      ...reportChanged(lang),
      "CHARA_INVALID_INPUT:reason": { errors: { reason: reportsMessages(lang).refusals.noteLength } },
    });
  }
  revalidatePath(path);
  return { done: true };
}

// A decision of FR-S1 on a report: hide the item, suspend its organisation or dismiss, with the statement of reasons. The
// database closes the report in the same transaction and informs the affected party and the reporter.
export async function decideReport(input: ReportDecisionInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = reportDecisionInputSchema.extend({ reason: statementSchema(lang) }).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { id, decision, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const path = adminPath(lang, `reports/${id}`);
  const { error } = await (await adminClient()).rpc("moderation_decide", { p_decision: decision, p_reasons: reason, p_report: id });
  if (error) {
    return adminRefusal(error, path, {
      ...reportChanged(lang),
      ...targetChanged(lang),
      "CHARA_INVALID_STATE:not_in_review": { message: reportsMessages(lang).refusals.notInReview },
    });
  }
  revalidatePath(path);
  return { done: true };
}

function messageRefusals(lang: Locale) {
  const t = reportsMessages(lang).refusals;
  return {
    CHARA_FORBIDDEN: { message: t.openForbidden },
    "CHARA_FORBIDDEN:release_off": { message: t.partNotLive },
    "CHARA_INVALID_STATE:new": { message: t.reviewFirst },
    "CHARA_INVALID_STATE:actioned": changed(lang, "actioned"),
    "CHARA_INVALID_STATE:dismissed": changed(lang, "dismissed"),
    "CHARA_NOT_FOUND:message_gone": { message: t.messageGone },
  };
}

// Opens the reported message and the ten around it, or the reported contact request, for the handler of the report (FR-P3
// AC7, NFR-C5). Each call is one opening, which the database audits, so the page asks for it only when the handler
// chooses to read it.
export async function openReportedMessage(id: number): Promise<AdminResult & { messages?: ReportedMessage[] }> {
  const lang = await requestLang();
  const parsed = reportIdSchema.safeParse(id);
  if (!parsed.success) return { message: adminMessages(lang).noLongerExists };
  await requirePlatformRole(lang, ["trust_safety"]);
  const result = await getReportedMessage(parsed.data);
  if (!result.ok) return adminRefusal(result.error, adminPath(lang, `reports/${parsed.data}`), messageRefusals(lang));
  return { done: true, messages: result.messages };
}

type PartnerProfileInput = { id: string; action: "hide" | "unhide"; reason: string };

// A partner profile hidden or shown again on staff's own finding, from the page of the organisation.
export async function moderatePartnerProfile(input: PartnerProfileInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = jobModerationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { id, action, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const path = adminPath(lang, `organizations/${id}`);
  const { error } = await (await adminClient()).rpc("moderation_decide", {
    p_decision: action,
    p_reasons: reason,
    p_target_type: "partner_profile",
    p_target_id: id,
  });
  if (error) return adminRefusal(error, path, targetChanged(lang));
  revalidatePath(path);
  return { done: true };
}

// Trust & Safety and the Platform Administrator open a file of a complaint, once it has been checked.
export async function openComplaintFile(fileId: string): Promise<AdminResult & { url?: string }> {
  const lang = await requestLang();
  const id = z.uuid().safeParse(fileId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  await requirePlatformRole(lang, ["trust_safety", "admin"]);
  const link = await requestComplaintFile(id.data);
  if ("url" in link) return { url: link.url };
  if (link.refusal === "not_scanned") return { message: reportsMessages(lang).refusals.fileNotChecked };
  if (link.refusal === "unavailable") return { message: reportsMessages(lang).refusals.fileUnavailable };
  return { message: errorMessages(lang).genericFailure };
}
