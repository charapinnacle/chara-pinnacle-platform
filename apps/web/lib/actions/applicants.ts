"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { resolveApplicantTarget } from "@/lib/actions/applicant-target";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import { type BoardCounts, getBoardCounts } from "@/lib/dal/applicant-list";
import { bulkSetApplicationStatus, setApplicationStatus, type BulkItem, type StageRefusal } from "@/lib/dal/applicants";
import { requireOrgRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsActionMessages } from "@/lib/i18n/messages/company/applicants-actions";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { applicantPath } from "@/lib/routes";
import { bulkActionInputSchema, stageChangeInputSchema, type BulkActionInput, type StageChangeInput } from "@/lib/validation/applicant";
import { slugSchema } from "@/lib/validation/team";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type StageActionResult = { errors?: FieldErrors; message?: string; done?: true };

function refusalMessage(refusal: StageRefusal, lang: Locale): StageActionResult {
  const t = applicantsActionMessages(lang);
  switch (refusal.kind) {
    case "already_moved":
      return { message: t.stages.alreadyMoved };
    case "not_found":
      return { message: t.notFound };
    case "blocked":
      return { message: refusal.reason === "organization_suspended" ? t.stages.suspended : t.stages.readOnly };
    case "shortlisting_not_in_plan":
      return { message: t.stages.noShortlisting };
    case "note_too_long":
      return { errors: { note: t.stages.noteTooLong } };
    case "failed":
      return { message: errorMessages(lang).genericFailure };
  }
}

// Only the target stage and the note are read from the call; the stage rules are the database's.
export async function changeApplicantStage(
  slug: string,
  applicationId: string,
  input: StageChangeInput,
): Promise<StageActionResult> {
  const lang = await requestLang();
  const target = await resolveApplicantTarget(slug, applicationId);
  if (!target) return refusalMessage({ kind: "not_found" }, lang);
  const parsed = stageChangeInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const refusal = await setApplicationStatus(target.applicationId, parsed.data.status, parsed.data.note);
  revalidatePath(applicantPath(lang, target.organization.slug, target.applicationId));
  return refusal ? refusalMessage(refusal, lang) : { done: true };
}

// What the polling board asks, every few seconds: the count of each stage of a vacancy, or null for an id that is none.
// There is no page guard on this path, to keep it to one request: the function counts with the rights of the caller, so
// the database lets through only the applications of the organizations the caller is an active member of, and a caller
// without a session gets an error.
export async function readBoardCounts(jobId: string): Promise<BoardCounts | null> {
  const parsedId = z.uuid().safeParse(jobId);
  return parsedId.success ? getBoardCounts(parsedId.data) : null;
}

type BulkSummary = { updated: string[]; refused: { id: string; message: string }[] };

type BulkActionResult = StageActionResult & { summary?: BulkSummary };

function itemMessage({ errorCode, status }: BulkItem, lang: Locale): string {
  const t = applicantsActionMessages(lang);
  switch (errorCode) {
    case "CHARA_INVALID_TRANSITION":
      return status ? t.stages.notAllowedFrom(applicationStatusLabel(status, lang)) : t.stages.notAllowedFromCurrent;
    case "CHARA_NOT_FOUND":
      return t.notFound;
    case "CHARA_FEATURE_NOT_IN_PLAN":
      return t.stages.noShortlisting;
    case "CHARA_FORBIDDEN":
      return t.stages.suspended;
    default:
      return errorMessages(lang).genericFailure;
  }
}

// Several applications get the same target and note. The caller's role is checked for the organization of the address
// (owners and admins at aal2) and the DAL sends on only the ids of that organization, as the single change does; the
// database judges every item (the transition table, the plan), so the stage rules are not repeated here.
export async function bulkChangeApplicantStage(slug: string, input: BulkActionInput): Promise<BulkActionResult> {
  const lang = await requestLang();
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return refusalMessage({ kind: "not_found" }, lang);
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", { hideFromOutsiders: true });
  if (organization.suspended) return refusalMessage({ kind: "blocked", reason: "organization_suspended" }, lang);
  const parsed = bulkActionInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const outcome = await bulkSetApplicationStatus(organization.id, parsed.data.applicationIds, parsed.data.status, parsed.data.note);
  if ("refusal" in outcome) return refusalMessage(outcome.refusal, lang);
  return {
    summary: {
      updated: outcome.items.filter((item) => item.ok).map((item) => item.applicationId),
      refused: outcome.items.filter((item) => !item.ok).map((item) => ({ id: item.applicationId, message: itemMessage(item, lang) })),
    },
  };
}
