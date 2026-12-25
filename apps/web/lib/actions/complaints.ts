"use server";

import * as z from "zod";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { complaintMessages } from "@/lib/i18n/messages/reports/complaint";
import { requestLang } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { COMPLAINT_BUCKET, complaintInputSchema, type ComplaintInput } from "@/lib/validation/complaint";
import { sanitiseFileName } from "@/lib/validation/documents";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type ComplaintResult = {
  errors?: FieldErrors;
  message?: string;
  reference?: string;
  uploads?: { path: string; token: string }[];
};

const fieldByDetail: Record<string, string> = {
  category: "category",
  details: "details",
  outcome: "outcome",
  reference: "reference",
  incident_on: "incidentOn",
  good_faith: "goodFaith",
  files: "files",
  file: "files",
};

const storedSchema = z.object({ reference: z.string().regex(/^R-\d{6,}$/), files: z.array(z.string()) });

// Metadata first, as for candidate documents: submit_complaint stores the complaint and a pending row per file, and each
// object name is signed here with the complainant's own session, so the storage insert policy decides. The browser then
// sends the files straight to Storage; none passes through a Next.js request.
export async function submitComplaint(input: ComplaintInput): Promise<ComplaintResult> {
  const lang = await requestLang();
  const t = complaintMessages(lang);
  await requireUser(lang);
  const parsed = complaintInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { category, details, outcome, incidentOn, reference, files } = parsed.data;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("submit_complaint", {
    p_category: category,
    p_details: details,
    p_requested_outcome: outcome,
    p_good_faith: true,
    p_incident_on: incidentOn || undefined,
    p_related_reference: reference || undefined,
    p_files: files.map((file) => ({ name: sanitiseFileName(file.name), mime: file.type, size: file.size })),
  });
  if (error) {
    if (error.message === "CHARA_RATE_LIMITED") return { message: t.tooManyToday };
    const field = error.message === "CHARA_INVALID_INPUT" && error.details ? fieldByDetail[error.details] : undefined;
    if (field) return { errors: { [field]: t.checkValue } };
    return { message: faultMessage(logFault("Complaint", error), lang) };
  }

  const [stored] = storedSchema.array().length(1).parse(data);
  const signed = await Promise.all(stored.files.map((path) => supabase.storage.from(COMPLAINT_BUCKET).createSignedUploadUrl(path)));
  const failed = signed.find((result) => result.error);
  if (failed?.error) {
    logFault("Complaint upload link", failed.error);
    return { reference: stored.reference, uploads: [] };
  }
  return { reference: stored.reference, uploads: signed.flatMap((result) => (result.data ? [{ path: result.data.path, token: result.data.token }] : [])) };
}
