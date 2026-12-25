"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { requestDocumentLink } from "@/lib/dal/applicant-review";
import type { StageRefusal } from "@/lib/dal/applicants";
import {
  addSubmissionNote,
  bulkSetSubmissionStatus,
  getEmployerSubmission,
  listSubmissionDocuments,
  setSubmissionStatus,
  type SubmissionBulkItem,
} from "@/lib/dal/submission-pipeline";
import { requireOrgRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { submissionRefusalMessages } from "@/lib/i18n/messages/network/submission-refusals";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { requestLang } from "@/lib/i18n/server";
import { employerSubmissionPath } from "@/lib/routes";
import {
  SUBMISSION_REASON_MIN_CHARS,
  submissionBulkInputSchema,
  submissionNoteInputSchemaIn,
  submissionStageInputSchema,
  type SubmissionBulkInput,
  type SubmissionNoteInput,
  type SubmissionStageInput,
} from "@/lib/validation/submission-pipeline";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

type ActionResult = { errors?: FieldErrors; message?: string; done?: true };

function messagesIn(lang: Locale) {
  return submissionRefusalMessages(lang).pipeline;
}

// The organisation of the address, with the caller's role checked (owners and admins at aal2), and the submission must be
// one of its approved ones, so the role and the two-step check are those of the employer that owns it.
async function resolveSubmission(slug: string, submissionId: string, lang: Locale) {
  const parsedSlug = slugSchema.safeParse(slug);
  const parsedId = z.uuid().safeParse(submissionId);
  if (!parsedSlug.success || !parsedId.success) return null;
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", { hideFromOutsiders: true });
  const submission = await getEmployerSubmission(parsedId.data);
  return submission?.organizationId === organization.id ? { organization, submission } : null;
}

function refusalMessage(refusal: StageRefusal, lang: Locale): ActionResult {
  const t = messagesIn(lang);
  switch (refusal.kind) {
    case "already_moved":
      return { message: t.alreadyMoved };
    case "not_found":
      return { message: t.notFound };
    case "blocked":
      return { message: refusal.reason === "organization_suspended" ? t.suspended : t.noPlan };
    case "shortlisting_not_in_plan":
      return { message: t.noShortlisting };
    case "note_too_long":
      return { errors: { note: t.reasonLength(SUBMISSION_REASON_MIN_CHARS) } };
    case "failed":
      return { message: errorMessages(lang).genericFailure };
  }
}

export async function changeSubmissionStage(slug: string, submissionId: string, input: SubmissionStageInput): Promise<ActionResult> {
  const lang = await requestLang();
  const target = await resolveSubmission(slug, submissionId, lang);
  if (!target) return { message: messagesIn(lang).notFound };
  const parsed = submissionStageInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const refusal = await setSubmissionStatus(target.submission.id, parsed.data.status, parsed.data.note);
  revalidatePath(employerSubmissionPath(lang, target.organization.slug, target.submission.id));
  return refusal ? refusalMessage(refusal, lang) : { done: true };
}

function itemMessage({ errorCode }: SubmissionBulkItem, lang: Locale): string {
  const t = messagesIn(lang);
  switch (errorCode) {
    case "CHARA_INVALID_TRANSITION":
      return t.skippedTransition;
    case "CHARA_NOT_FOUND":
      return t.skippedNotFound;
    case "CHARA_FEATURE_NOT_IN_PLAN":
      return t.skippedShortlisting;
    default:
      return errorMessages(lang).genericFailure;
  }
}

export type SubmissionBulkSummary = { moved: string[]; skipped: { id: string; message: string }[] };

// Several submitted candidates get the same target and reason (FR-O5 AC8); the database judges each one and the summary
// reports the moved and the skipped.
export async function bulkChangeSubmissionStage(
  slug: string,
  input: SubmissionBulkInput,
): Promise<ActionResult & { summary?: SubmissionBulkSummary }> {
  const lang = await requestLang();
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: messagesIn(lang).notFound };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", { hideFromOutsiders: true });
  if (organization.suspended) return refusalMessage({ kind: "blocked", reason: "organization_suspended" }, lang);
  const parsed = submissionBulkInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const outcome = await bulkSetSubmissionStatus(parsed.data.submissionIds, parsed.data.status, parsed.data.note);
  if ("refusal" in outcome) return refusalMessage(outcome.refusal, lang);
  return {
    summary: {
      moved: outcome.items.filter((item) => item.ok).map((item) => item.submissionId),
      skipped: outcome.items.filter((item) => !item.ok).map((item) => ({ id: item.submissionId, message: itemMessage(item, lang) })),
    },
  };
}

function noteRefusals(lang: Locale) {
  const t = messagesIn(lang);
  return {
    not_found: t.notFound,
    read_only_free_plan: t.noteNoPlan,
    organization_suspended: t.noteSuspended,
    invalid: t.noteInvalid,
    rate_limited: submissionRefusalMessages(lang).tooManyChanges,
    failed: errorMessages(lang).genericFailure,
  };
}

export async function addSubmissionInternalNote(slug: string, submissionId: string, input: SubmissionNoteInput): Promise<ActionResult> {
  const lang = await requestLang();
  const parsed = submissionNoteInputSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const target = await resolveSubmission(slug, submissionId, lang);
  if (!target) return { message: messagesIn(lang).notFound };
  const refusal = await addSubmissionNote(target.submission.id, parsed.data.body);
  if (refusal) return { message: noteRefusals(lang)[refusal] };
  revalidatePath(employerSubmissionPath(lang, target.organization.slug, target.submission.id));
  return { done: true };
}

function documentRefusals(lang: Locale) {
  const t = messagesIn(lang);
  return {
    unavailable: t.documentUnavailable,
    not_scanned: t.documentNotScanned,
    rate_limited: documentFileMessages(lang).rateLimited,
    failed: errorMessages(lang).genericFailure,
  };
}

// Only a document of this submission's share (the list the page shows) is asked for, for submission_review (FR-O5 AC6).
export async function openSubmissionDocument(slug: string, submissionId: string, documentId: string): Promise<{ url?: string; message?: string }> {
  const lang = await requestLang();
  const refusals = documentRefusals(lang);
  const parsedDocument = z.uuid().safeParse(documentId);
  const target = parsedDocument.success ? await resolveSubmission(slug, submissionId, lang) : null;
  if (!parsedDocument.success || !target) return { message: refusals.unavailable };
  const shared = await listSubmissionDocuments(target.submission.id);
  if (!shared.some((document) => document.id === parsedDocument.data)) return { message: refusals.unavailable };
  const link = await requestDocumentLink(parsedDocument.data, "submission_review");
  return "url" in link ? { url: link.url } : { message: refusals[link.refusal] };
}
