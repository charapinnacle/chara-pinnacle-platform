"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { requestRefusal } from "@/lib/data-export/presentation";
import { requestDataExportLink } from "@/lib/dal/data-export";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { dataExportMessages } from "@/lib/i18n/messages/worker/data-export";
import { requestLang } from "@/lib/i18n/server";
import { dataExportPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";

// The signed-in user asks for a copy of their data (FR-S3 AC8). The database allows one request per interval and says
// when the next one is accepted.
export async function requestDataExport(): Promise<{ message?: string }> {
  const lang = await requestLang();
  const t = dataExportMessages(lang);
  const failure = errorMessages(lang).genericFailure;
  await requireUser(lang, { consentGate: false });
  if (!(await isReleased("release_data_export"))) return { message: t.unavailable };
  const { error } = await (await createClient()).rpc("request_data_export");
  if (error) {
    if (error.message === "CHARA_RATE_LIMITED") {
      return { message: requestRefusal(error.details, error.hint, lang) ?? failure };
    }
    if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.unavailable };
    console.error("Requesting a data export failed", { code: error.code, message: /^CHARA_[A-Z_]+$/.test(error.message) ? error.message : undefined });
    return { message: failure };
  }
  revalidatePath(dataExportPath(lang));
  return {};
}

// A 10-minute link to a ready export of the caller; the database records the download.
export async function downloadDataExport(exportId: string): Promise<{ message?: string; url?: string }> {
  const lang = await requestLang();
  const t = dataExportMessages(lang);
  const failure = errorMessages(lang).genericFailure;
  const id = z.uuid().safeParse(exportId);
  if (!id.success) return { message: failure };
  await requireUser(lang, { consentGate: false });
  const link = await requestDataExportLink(id.data);
  if ("url" in link) return { url: link.url };
  if (link.refusal === "unavailable") return { message: t.noLongerAvailable };
  if (link.refusal === "rate_limited") return { message: t.tooManyFiles };
  return { message: failure };
}
