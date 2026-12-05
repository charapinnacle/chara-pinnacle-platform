"use server";

import * as z from "zod";
import { GENERIC_FAILURE } from "@/lib/auth-errors";
import { requestDocumentLink } from "@/lib/dal/applicant-review";
import { getWorkerFullProfile } from "@/lib/dal/full-profile";
import { requireOrgRole } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
import { DOCUMENT_RATE_LIMITED } from "@/lib/validation/documents";
import { slugSchema } from "@/lib/validation/team";

type OpenResult = { url?: string; message?: string };

const refusals = {
  unavailable: "This document is no longer available.",
  not_scanned: "This file is still being checked and cannot be opened yet.",
  rate_limited: DOCUMENT_RATE_LIMITED,
  failed: GENERIC_FAILURE,
} as const;

// The document must be one of the full profile the organisation may open now; the database checks the same again and
// writes the download to the worker's access log.
export async function openFullProfileDocument(slug: string, cardId: string, documentId: string): Promise<OpenResult> {
  const parsed = z.object({ slug: slugSchema, card: z.uuid(), document: z.uuid() }).safeParse({ slug, card: cardId, document: documentId });
  if (!parsed.success) return { message: refusals.unavailable };
  const { organization } = await requireOrgRole(defaultLocale, parsed.data.slug, "member", {
    mfa: false,
    hideFromOutsiders: true,
    partner: "either",
  });
  const result = await getWorkerFullProfile(organization.id, parsed.data.card);
  if (result.state !== "ok" || !result.profile.documents.some((document) => document.id === parsed.data.document)) {
    return { message: refusals.unavailable };
  }
  const link = await requestDocumentLink(parsed.data.document, "full_profile");
  return "url" in link ? { url: link.url } : { message: refusals[link.refusal] };
}
