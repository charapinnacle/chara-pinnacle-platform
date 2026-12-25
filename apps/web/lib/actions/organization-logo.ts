"use server";

import { revalidatePath } from "next/cache";
import { requireOrgRole } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { orgActionMessages } from "@/lib/i18n/messages/company/org-actions";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { LOGO_BUCKET, logoFileSchema, type LogoFile } from "@/lib/organizations/logo";
import { createClient } from "@/lib/supabase/server";
import { slugSchema } from "@/lib/validation/team";

type LogoUpload = { upload?: { path: string; token: string }; message?: string };
type LogoResult = { message?: string };

async function managed(slug: string, lang: Locale) {
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return null;
  const { organization } = await requireOrgRole(lang, parsed.data, "admin", { partner: "either" });
  return organization;
}

// The old file of a replaced or removed logo is deleted by the person who replaced it; a file left behind is harmless,
// as nothing points at it any more.
async function removeFile(path: string | null) {
  if (!path) return;
  const supabase = await createClient();
  const { error } = await supabase.storage.from(LOGO_BUCKET).remove([path]);
  if (error) logFault("Removing the previous logo", error);
}

// Reserves the name of the new logo, then a signed upload URL for it, minted with the person's own session, so the
// storage insert policy decides; the browser sends the file there itself.
export async function startLogoUpload(slug: string, file: LogoFile): Promise<LogoUpload> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const parsedFile = logoFileSchema(lang).safeParse(file);
  if (!parsedFile.success) return { message: parsedFile.error.issues[0]?.message ?? failure };
  const organization = await managed(slug, lang);
  if (!organization) return { message: failure };
  const supabase = await createClient();
  const { data: path, error } = await supabase.rpc("start_organization_logo_upload", {
    p_org: organization.id,
    p_mime: parsedFile.data.type,
  });
  if (error) return { message: faultMessage(logFault("Logo upload", error), lang) };
  const { data, error: signError } = await supabase.storage.from(LOGO_BUCKET).createSignedUploadUrl(path);
  if (signError) return { message: faultMessage(logFault("Logo upload link", signError), lang) };
  return { upload: { path: data.path, token: data.token } };
}

// Makes the uploaded file the logo, once it is in Storage.
export async function confirmLogo(slug: string): Promise<LogoResult> {
  const lang = await requestLang();
  const organization = await managed(slug, lang);
  if (!organization) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  const { data: previous, error } = await supabase.rpc("set_organization_logo", { p_org: organization.id });
  if (error) {
    if (error.message === "CHARA_INVALID_INPUT") return { message: orgActionMessages(lang).imageNotArrived };
    return { message: faultMessage(logFault("Logo confirmation", error), lang) };
  }
  await removeFile(previous);
  revalidatePath(`/${lang}/org/${organization.slug}/profile`);
  return {};
}

export async function removeLogo(slug: string): Promise<LogoResult> {
  const lang = await requestLang();
  const organization = await managed(slug, lang);
  if (!organization) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  const { data: previous, error } = await supabase.rpc("remove_organization_logo", { p_org: organization.id });
  if (error) return { message: faultMessage(logFault("Logo removal", error), lang) };
  await removeFile(previous);
  revalidatePath(`/${lang}/org/${organization.slug}/profile`);
  return {};
}
