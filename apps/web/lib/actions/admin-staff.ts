"use server";

import { revalidatePath } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { mfaResetMessages } from "@/lib/i18n/messages/admin/mfa-reset";
import { staffMessages } from "@/lib/i18n/messages/admin/staff";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import {
  grantFormSchema,
  legalDocumentSchema,
  mfaResetFormSchema,
  revokeInputSchema,
  type GrantForm,
  type LegalDocumentForm,
  type MfaResetForm,
} from "@/lib/validation/admin";
import { fieldErrors } from "@/lib/validation/sign-up";

function reasonRefusal(lang: string) {
  return { "CHARA_INVALID_INPUT:reason": { errors: { reason: staffMessages(lang).refusals.reasonLength } } };
}

export async function grantRole(input: GrantForm): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = grantFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const t = staffMessages(lang).refusals;
  const { email, role, reason } = parsed.data;
  const path = adminPath(lang, "staff");
  const supabase = await adminClient();

  const found = await supabase.rpc("admin_search_users", { p_term: email, p_limit: 5 });
  if (found.error) return adminRefusal(found.error, path);
  const person = found.data.find((row) => row.email.toLowerCase() === email);
  if (!person) return { errors: { email: t.noAccount } };

  const { error } = await supabase.rpc("grant_platform_role", { p_user_id: person.id, p_role: role, p_reason: reason });
  if (error) {
    return adminRefusal(error, path, {
      ...reasonRefusal(lang),
      "CHARA_FORBIDDEN:own_account": { errors: { email: t.ownAccount } },
      CHARA_CONFLICT: { errors: { role: t.alreadyHeld } },
      "CHARA_INVALID_INPUT:user": { errors: { email: t.noActiveAccount } },
    });
  }
  revalidatePath(path);
  return { done: true };
}

export async function revokeRole(input: { userId: string; role: string; reason: string }): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = revokeInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const t = staffMessages(lang).refusals;
  const path = adminPath(lang, "staff");
  const { error } = await (await adminClient()).rpc("revoke_platform_role", {
    p_user_id: parsed.data.userId,
    p_role: parsed.data.role,
    p_reason: parsed.data.reason,
  });
  if (error) {
    return adminRefusal(error, path, {
      ...reasonRefusal(lang),
      "CHARA_FORBIDDEN:last_administrator": { message: t.lastAdministrator },
      CHARA_CONFLICT: { message: t.alreadyRevoked },
      "CHARA_INVALID_INPUT:role": { message: t.notHeld },
    });
  }
  revalidatePath(path);
  return { done: true };
}

export async function resetMfa(input: MfaResetForm): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = mfaResetFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const t = mfaResetMessages(lang);
  const { userId, reason } = parsed.data;
  const { error } = await (await adminClient()).rpc("reset_mfa", { p_user_id: userId, p_reason: reason });
  if (error) {
    return adminRefusal(error, adminPath(lang, "mfa-reset"), {
      ...reasonRefusal(lang),
      "CHARA_FORBIDDEN:own_account": { message: t.ownAccount },
      "CHARA_INVALID_INPUT:user": { errors: { userId: t.noUser } },
    });
  }
  return { done: true };
}

export async function publishLegalDocument(input: LegalDocumentForm): Promise<AdminResult & { version?: number }> {
  const lang = await requestLang();
  const parsed = legalDocumentSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const t = staffMessages(lang).legalRefusals;
  const { slug, title, body, changeSummary, isDraft } = parsed.data;
  const path = adminPath(lang, "legal");
  const { data, error } = await (await adminClient()).rpc("publish_legal_document", {
    p_slug: slug,
    p_title: title,
    p_body: body,
    p_change_summary: changeSummary,
    p_is_draft: isDraft,
  });
  if (error) {
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:slug": { errors: { slug: t.slug } },
      "CHARA_INVALID_INPUT:title": { errors: { title: t.title } },
      "CHARA_INVALID_INPUT:body": { errors: { body: t.body } },
      "CHARA_INVALID_INPUT:change_summary": { errors: { changeSummary: t.changeSummary } },
      CHARA_CONFLICT: { message: t.current },
    });
  }
  revalidatePath(path);
  return { done: true, version: data };
}
