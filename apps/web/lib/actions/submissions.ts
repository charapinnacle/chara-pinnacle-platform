"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { isProfileField, profileFieldsIn } from "@/lib/applications/presentation";
import type { UsagePrompt } from "@/lib/billing/limits";
import { getApplyLimits } from "@/lib/dal/applications";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import { getUsagePrompts } from "@/lib/dal/usage";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { submissionRefusalMessages } from "@/lib/i18n/messages/network/submission-refusals";
import { requestLang } from "@/lib/i18n/server";
import { reportQuotaRefused } from "@/lib/quota-refused";
import { newSubmissionPath, partnerSubmissionsPath, requirementSubmissionsPath, submissionPath, submissionsPath } from "@/lib/routes";
import { SUBMISSION_LIMIT_KEY } from "@/lib/submissions/presentation";
import { answerRefusal, submitRefusal, withdrawRefusal } from "@/lib/submissions/refusal";
import { createClient } from "@/lib/supabase/server";
import {
  approveFormSchema,
  submitCandidateFormSchemaIn,
  type ApproveFormInput,
  type SubmitCandidateFormInput,
} from "@/lib/validation/submission";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

const idSchema = z.uuid();

export type SubmitCandidateResult = {
  errors?: FieldErrors;
  message?: string;
  limitReached?: UsagePrompt;
  sent?: { existing: boolean };
};

// Asks the candidate at the address for permission to submit them for the requirement (FR-O4 step Request, AC1 to AC4,
// AC12), for any accepted member of the partner (no aal2) while the release is on; submit_candidate checks the selection,
// the plan, the commitment and the monthly limit again. The reply is the same whether the address has an account or not
// (AC2), and a second press for the same address answers the request already sent, counting nothing.
export async function submitCandidate(slug: string, requirementId: string, input: SubmitCandidateFormInput): Promise<SubmitCandidateResult> {
  const lang = await requestLang();
  const t = submissionRefusalMessages(lang);
  const id = idSchema.safeParse(requirementId);
  const parsedSlug = slugSchema.safeParse(slug);
  if (!id.success || !parsedSlug.success) return { message: errorMessages(lang).genericFailure };
  const parsed = submitCandidateFormSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await isReleased("release_candidate_submissions"))) return { message: t.releaseOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", { mfa: false, hideFromOutsiders: true, partner: true });

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("submit_candidate", {
    p_org: organization.id,
    p_requirement: id.data,
    p_email: parsed.data.email,
    p_note: parsed.data.note === "" ? undefined : parsed.data.note,
  });
  // A refusal (the monthly limit above all) keeps the form as typed: revalidating would re-render it as the limit panel.
  if (!error) {
    revalidatePath(partnerSubmissionsPath(lang, organization.slug));
    revalidatePath(requirementSubmissionsPath(lang, organization.slug, id.data));
    revalidatePath(newSubmissionPath(lang, organization.slug, id.data));
    return { sent: { existing: data[0]?.existing ?? false } };
  }

  const refusal = submitRefusal(error, lang);
  switch (refusal.kind) {
    case "field":
      return { errors: { [refusal.field]: refusal.message } };
    case "limit": {
      const prompts = await getUsagePrompts(organization.id, organization.type, [SUBMISSION_LIMIT_KEY], lang).catch(() => null);
      const prompt = prompts?.[SUBMISSION_LIMIT_KEY];
      return prompt ? { limitReached: prompt } : { message: t.limit };
    }
    case "message":
      if (error.message === "CHARA_RATE_LIMITED") reportQuotaRefused("audited_write", "submission");
      return { message: refusal.message };
    case "fault":
      return { message: faultMessage(logFault("Sending the submission request", error), lang) };
  }
}

export type AnswerResult = { errors?: FieldErrors; message?: string; missing?: { label: string; section: string }[]; done?: boolean };

// The candidate from the session, never from the form (FR-O4 roles: only the worker the request was sent to answers it);
// the database answers anyone else with not found.
async function candidate(lang: Locale): Promise<"release_off" | "not_candidate" | null> {
  const user = await requireUser(lang);
  if (user.accountKind !== "worker") return "not_candidate";
  return (await isReleased("release_candidate_submissions")) ? null : "release_off";
}

function revalidateCandidate(id: string, lang: Locale): void {
  revalidatePath(submissionsPath(lang));
  revalidatePath(submissionPath(lang, id));
}

function answerFailure(error: { code?: string; message: string; details?: string | null }, action: string, lang: Locale): AnswerResult {
  const refusal = answerRefusal(error, lang);
  switch (refusal.kind) {
    case "field":
      return { errors: { documentIds: refusal.message } };
    case "profile": {
      const fields = profileFieldsIn(lang);
      const missing = refusal.missing.map((field) => (isProfileField(field) ? fields[field] : { label: field, section: "basics" }));
      return { message: submissionRefusalMessages(lang).completePassport, missing };
    }
    case "message":
      return { message: refusal.message };
    case "fault":
      return { message: faultMessage(logFault(action, error), lang) };
  }
}

// Approves the request and shares the profile and the chosen documents with the employer (FR-O4 step Approve, AC5),
// after the consent to the sharing notice: approve_submission writes the consent, the share and the snapshot in one
// transaction and tells the partner and the employer (NFR-C4).
export async function approveSubmission(submissionId: string, input: ApproveFormInput): Promise<AnswerResult> {
  const lang = await requestLang();
  const t = submissionRefusalMessages(lang);
  const id = idSchema.safeParse(submissionId);
  if (!id.success) return { message: t.requestNotFound };
  const refused = await candidate(lang);
  if (refused === "not_candidate") return { message: t.requestNotFound };
  if (refused === "release_off") return { message: t.releaseOff };
  const parsed = approveFormSchema((await getApplyLimits()).documentsMax, lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { error } = await supabase.rpc("approve_submission", { p_submission: id.data, p_document_ids: parsed.data.documentIds });
  revalidateCandidate(id.data, lang);
  if (!error) return { done: true };
  return answerFailure(error, "Approving the submission request", lang);
}

// Declines the request (FR-O4 step Decline, AC7): nothing reaches the employer and the partner reads "Declined by
// candidate".
export async function declineSubmission(submissionId: string): Promise<AnswerResult> {
  const lang = await requestLang();
  const t = submissionRefusalMessages(lang);
  const id = idSchema.safeParse(submissionId);
  if (!id.success) return { message: t.requestNotFound };
  const refused = await candidate(lang);
  if (refused === "not_candidate") return { message: t.requestNotFound };
  if (refused === "release_off") return { message: t.releaseOff };

  const supabase = await createClient();
  const { error } = await supabase.rpc("decline_submission", { p_submission: id.data });
  revalidateCandidate(id.data, lang);
  if (!error) return { done: true };
  return answerFailure(error, "Declining the submission request", lang);
}

// Withdraws an approved submission at any stage (FR-O4 step Withdraw, AC9): the share is revoked at once. A second press,
// or a second tab, finds it withdrawn already, which is the outcome asked for.
export async function withdrawSubmission(submissionId: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const t = submissionRefusalMessages(lang);
  const id = idSchema.safeParse(submissionId);
  if (!id.success) return { message: t.notWithdrawable };
  const refused = await candidate(lang);
  if (refused === "not_candidate") return { message: t.notWithdrawable };
  if (refused === "release_off") return { message: t.releaseOff };

  const supabase = await createClient();
  const { error } = await supabase.rpc("withdraw_submission", { p_submission: id.data });
  revalidateCandidate(id.data, lang);
  if (!error) return {};
  const refusal = withdrawRefusal(error, lang);
  if (refusal.kind === "withdrawn") return {};
  if (refusal.kind === "message") return { message: refusal.message };
  return { message: faultMessage(logFault("Withdrawing the submission", error), lang) };
}
