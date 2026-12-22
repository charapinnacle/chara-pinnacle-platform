"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { documentMessages } from "@/lib/i18n/messages/worker/documents";
import { requestLang } from "@/lib/i18n/server";
import { reportQuotaRefused } from "@/lib/quota-refused";
import { homePath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { DOCUMENT_BUCKET, documentIdSchema, documentSchemas, sanitiseFileName, type RenameInput, type UploadInput } from "@/lib/validation/documents";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type DocumentResult = { errors?: FieldErrors; message?: string };
type UploadTicket = DocumentResult & { upload?: { documentId: string; path: string; token: string } };
type DownloadResult = DocumentResult & { url?: string };

function refusal(error: PostgrestError, lang: Locale): DocumentResult {
  const t = documentMessages(lang);
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "expires_on") return { errors: { expiresOn: t.farAhead } };
  if (error.message === "CHARA_LIMIT_REACHED" && error.details === "worker_documents") {
    reportQuotaRefused("worker_documents", "document");
    return { message: t.tooManyDocuments };
  }
  if (error.message === "CHARA_RATE_LIMITED") {
    reportQuotaRefused("audited_write", "document");
    return { message: t.tooManyChanges };
  }
  return { message: faultMessage(logFault("Document action", error), lang) };
}

// The reminders on the dashboard show the title and the expiry date.
function settle(lang: Locale): DocumentResult {
  revalidatePath(homePath(lang, "worker"));
  return {};
}

// Metadata first: the row exists before any byte is sent. The browser then sends the file straight to Storage through the
// signed upload URL, which is minted with the candidate's own session, so the storage insert policy decides. The id is
// chosen here because the storage path carries it; a row whose upload never finishes stays pending until it is deleted.
export async function startDocumentUpload(input: UploadInput): Promise<UploadTicket> {
  const lang = await requestLang();
  const { id: userId } = await requireUser(lang);
  const parsed = documentSchemas(lang).uploadSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { type, title, expiresOn, file } = parsed.data;

  const documentId = crypto.randomUUID();
  const fileName = sanitiseFileName(file.name);
  const path = `${userId}/${documentId}/${fileName}`;
  const supabase = await createClient();
  const { error } = await supabase.from("worker_documents").insert({
    id: documentId,
    worker_user_id: userId,
    type,
    title,
    storage_path: path,
    file_name: fileName,
    mime: file.type,
    size_bytes: file.size,
    expires_on: expiresOn,
  });
  if (error) return refusal(error, lang);

  const { data, error: signError } = await supabase.storage.from(DOCUMENT_BUCKET).createSignedUploadUrl(path);
  if (signError) return { message: faultMessage(logFault("Document upload link", signError), lang) };
  settle(lang);
  return { upload: { documentId, path: data.path, token: data.token } };
}

export async function renameDocument(documentId: string, input: RenameInput): Promise<DocumentResult> {
  const lang = await requestLang();
  const { id: userId } = await requireUser(lang);
  const id = documentIdSchema.safeParse(documentId);
  const parsed = documentSchemas(lang).renameFormSchema.safeParse(input);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("worker_documents")
    .update({ title: parsed.data.title })
    .eq("id", id.data)
    .eq("worker_user_id", userId)
    .select("id");
  if (error) return refusal(error, lang);
  if (data.length === 0) return { message: documentMessages(lang).noLongerExists };
  return settle(lang);
}

export async function deleteDocument(documentId: string): Promise<DocumentResult> {
  const lang = await requestLang();
  await requireUser(lang);
  const id = documentIdSchema.safeParse(documentId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  const { error } = await supabase.rpc("delete_worker_document", { p_document_id: id.data });
  if (error && error.code !== "P0002") return refusal(error, lang);
  return settle(lang);
}

// A link that lives 60 seconds and makes the browser save the file instead of showing it. The path comes from
// document_access_grant, which checks the scan state and logs the download before anything is signed; the storage select
// policy then lets the owner's session sign the path it returned.
export async function getDocumentDownload(documentId: string): Promise<DownloadResult> {
  const lang = await requestLang();
  const t = documentMessages(lang);
  await requireUser(lang);
  const id = documentIdSchema.safeParse(documentId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("document_access_grant", { p_document_id: id.data, p_purpose: "owner_download" });
  if (error) {
    if (error.code === "P0002") return { message: t.noLongerExists };
    if (error.message === "CHARA_DOCUMENT_NOT_SCANNED") return { message: t.cannotDownload };
    if (error.message === "CHARA_RATE_LIMITED") return { message: documentFileMessages(lang).rateLimited };
    return refusal(error, lang);
  }
  const grant = data[0];
  if (!grant) return { message: t.noLongerExists };
  const { data: signed, error: signError } = await supabase.storage
    .from(grant.bucket_id)
    .createSignedUrl(grant.object_path, 60, { download: grant.file_name });
  if (signError) return { message: faultMessage(logFault("Document download link", signError), lang) };
  return { url: signed.signedUrl };
}
