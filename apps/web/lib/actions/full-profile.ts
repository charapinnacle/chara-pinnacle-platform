"use server";

import * as z from "zod";
import { requestDocumentLink } from "@/lib/dal/applicant-review";
import { getWorkerFullProfile } from "@/lib/dal/full-profile";
import { requireOrgRole } from "@/lib/dal/session";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { findWorkersProfileMessages } from "@/lib/i18n/messages/network/find-workers-profile";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { requestLang } from "@/lib/i18n/server";
import { slugSchema } from "@/lib/validation/team";

type OpenResult = { url?: string; message?: string };

// The document must be one of the full profile the organisation may open now; the database checks the same again and
// writes the download to the worker's access log.
export async function openFullProfileDocument(slug: string, cardId: string, documentId: string): Promise<OpenResult> {
  const lang = await requestLang();
  const t = findWorkersProfileMessages(lang).document;
  const refusals = { unavailable: t.unavailable, not_scanned: t.notScanned, rate_limited: documentFileMessages(lang).rateLimited, failed: errorMessages(lang).genericFailure };
  const parsed = z.object({ slug: slugSchema, card: z.uuid(), document: z.uuid() }).safeParse({ slug, card: cardId, document: documentId });
  if (!parsed.success) return { message: refusals.unavailable };
  const { organization } = await requireOrgRole(lang, parsed.data.slug, "member", {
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
