"use server";

import { redirect } from "next/navigation";
import { refreshAppShell } from "@/lib/app/refresh-shell";
import { getPendingReconsents, getSignupDocuments } from "@/lib/dal/legal";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { requestLang } from "@/lib/i18n/server";
import { consentReturnPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import { accountChoiceSchema, splitAccountChoice } from "@/lib/validation/sign-up";
import {
  consentEntriesSchema,
  consentMessage,
  unacceptedDocuments,
  type ConsentEntry,
} from "@/lib/validation/consents";

export type ConsentActionResult = { error: string } | undefined;

function describe(code: string, lang: Locale): string {
  const t = consentMessages(lang);
  return code === "CHARA_CONSENT_REQUIRED" ? t.documentChanged : t.saveFailed;
}

export async function commitAccountKind(
  entries: ConsentEntry[],
): Promise<ConsentActionResult> {
  const lang = await requestLang();
  await requireUser(lang);
  const parsed = consentEntriesSchema.safeParse(entries);
  if (!parsed.success) return { error: consentMessages(lang).saveFailed };

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_account_kind", {
    p_consents: parsed.data,
  });
  if (error) return { error: describe(error.message, lang) };
  refreshAppShell();
  redirect(`/${lang}/onboarding`);
}

// For an account that has no kind yet (a Google sign-up): the kind, or a partner type (FR-J1), is chosen here, once, and
// committed with the consents.
export async function chooseAccountKind(
  choice: string,
  entries: ConsentEntry[],
): Promise<ConsentActionResult> {
  const lang = await requestLang();
  const failure = consentMessages(lang).saveFailed;
  await requireUser(lang);
  const parsedChoice = accountChoiceSchema.safeParse(choice);
  const parsedEntries = consentEntriesSchema.safeParse(entries);
  if (!parsedChoice.success || !parsedEntries.success) return { error: failure };
  const { kind, organizationType } = splitAccountChoice(parsedChoice.data);
  if (organizationType && !(await isReleased("release_partner_directories"))) return { error: failure };

  const missing = unacceptedDocuments(await getSignupDocuments(kind, organizationType), parsedEntries.data);
  if (missing.length > 0) return { error: consentMessage(missing[0], lang) };

  const supabase = await createClient();
  const { error } = await supabase.rpc("choose_account_kind", {
    p_kind: kind,
    p_consents: parsedEntries.data,
    p_org_type: organizationType,
  });
  if (error) return { error: describe(error.message, lang) };
  refreshAppShell();
  redirect(`/${lang}/onboarding`);
}

export async function acceptReconsents(
  next: string,
  entries: ConsentEntry[],
): Promise<ConsentActionResult> {
  const lang = await requestLang();
  await requireUser(lang, { consentGate: false });
  const parsed = consentEntriesSchema.safeParse(entries);
  if (!parsed.success) return { error: consentMessages(lang).saveFailed };

  const missing = unacceptedDocuments(await getPendingReconsents(), parsed.data);
  if (missing.length > 0) return { error: consentMessage(missing[0], lang) };

  const supabase = await createClient();
  const { error } = await supabase.rpc("accept_consents", {
    p_consents: parsed.data,
  });
  if (error) return { error: describe(error.message, lang) };

  redirect(consentReturnPath(lang, next));
}
