"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { resolveApplicantTarget } from "@/lib/actions/applicant-target";
import { addApplicationNote, listSharedDocuments, requestDocumentLink, type NoteRefusal } from "@/lib/dal/applicant-review";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsActionMessages } from "@/lib/i18n/messages/company/applicants-actions";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { applicantPath } from "@/lib/routes";
import { noteInputSchema, type NoteInput } from "@/lib/validation/applicant";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type NoteResult = { errors?: FieldErrors; message?: string; done?: true };
type OpenResult = { url?: string; message?: string };

function noteRefusal(refusal: NoteRefusal, lang: Locale): string {
  const t = applicantsActionMessages(lang);
  return {
    not_found: t.notFound,
    read_only_free_plan: t.notes.readOnly,
    organization_suspended: t.notes.suspended,
    invalid: t.notes.invalid,
    rate_limited: t.notes.rateLimited,
    failed: errorMessages(lang).genericFailure,
  }[refusal];
}

function documentRefusal(refusal: "unavailable" | "not_scanned" | "rate_limited" | "failed", lang: Locale): string {
  const t = applicantsActionMessages(lang).documents;
  return {
    unavailable: t.unavailable,
    not_scanned: t.notScanned,
    rate_limited: documentFileMessages(lang).rateLimited,
    failed: errorMessages(lang).genericFailure,
  }[refusal];
}

export async function addInternalNote(slug: string, applicationId: string, input: NoteInput): Promise<NoteResult> {
  const lang = await requestLang();
  const parsed = noteInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const target = await resolveApplicantTarget(slug, applicationId);
  if (!target) return { message: noteRefusal("not_found", lang) };
  const refusal = await addApplicationNote(target.applicationId, target.organization.id, parsed.data.body);
  if (refusal) return { message: noteRefusal(refusal, lang) };
  revalidatePath(applicantPath(lang, target.organization.slug, target.applicationId));
  return { done: true };
}

// The document must be one the application shares (the same list the page shows): the database lets a member open any
// document shared with any organization they belong to, and the page must not be a way to reach another one's.
export async function openApplicantDocument(slug: string, applicationId: string, documentId: string): Promise<OpenResult> {
  const lang = await requestLang();
  const parsedDocument = z.uuid().safeParse(documentId);
  const target = parsedDocument.success ? await resolveApplicantTarget(slug, applicationId) : null;
  if (!parsedDocument.success || !target) return { message: documentRefusal("unavailable", lang) };
  const shared = await listSharedDocuments(target.applicationId);
  if (!shared.some((document) => document.id === parsedDocument.data)) return { message: documentRefusal("unavailable", lang) };
  const link = await requestDocumentLink(parsedDocument.data);
  return "url" in link ? { url: link.url } : { message: documentRefusal(link.refusal, lang) };
}
