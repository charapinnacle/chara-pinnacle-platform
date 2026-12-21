"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/dal/session";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { accountClosureMessages } from "@/lib/i18n/messages/worker/account-closure";
import { requestLang } from "@/lib/i18n/server";
import { settingsPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";

type ClosureResult = { message?: string };

// Asking for deletion must work for a candidate who has not accepted a new version of the terms yet, so the consent gate
// is off. The database decides who may ask, and a repeated call changes nothing.
async function callClosure(rpc: "request_account_deletion" | "cancel_account_deletion"): Promise<ClosureResult> {
  const lang = await requestLang();
  await requireUser(lang, { consentGate: false });
  const supabase = await createClient();
  const { error } = await supabase.rpc(rpc);
  if (error) {
    console.error("Account closure failed", { rpc, code: error.code, message: error.message });
    const t = accountClosureMessages(lang);
    const refusals: Readonly<Record<string, string>> = {
      cooling_off_ended: t.coolingOffEnded,
      rate_limited: t.rateLimited,
      platform_staff: t.platformStaff,
    };
    return { message: refusals[error.details] ?? errorMessages(lang).genericFailure };
  }
  revalidatePath(settingsPath(lang));
  return {};
}

export async function requestAccountDeletion(): Promise<ClosureResult> {
  return callClosure("request_account_deletion");
}

export async function cancelAccountDeletion(): Promise<ClosureResult> {
  return callClosure("cancel_account_deletion");
}
