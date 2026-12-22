"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { appealMessages } from "@/lib/i18n/messages/moderation/appeals";
import { requestLang } from "@/lib/i18n/server";
import { appealPath, appealsPath, mfaPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { appealInputSchema, GROUNDS_MAX, GROUNDS_MIN, type AppealInput } from "@/lib/validation/appeal";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

export type AppealResult = { errors?: FieldErrors; message?: string; done?: true };

function refusals(lang: Locale): Record<string, AppealResult> {
  const t = appealMessages(lang);
  return {
    "CHARA_INVALID_STATE:appeal_exists": { message: t.alreadyAppealed },
    "CHARA_INVALID_STATE:appeal_window_closed": { message: t.windowClosed },
    "CHARA_INVALID_STATE:not_in_effect": { message: t.nothingToAppeal },
    "CHARA_INVALID_INPUT:grounds": { errors: { grounds: t.groundsRange(GROUNDS_MIN, GROUNDS_MAX) } },
    "CHARA_FORBIDDEN:release_off": { message: t.notOpen },
    "CHARA_FORBIDDEN:": { message: t.ownerOrAdminOnly },
    "CHARA_NOT_FOUND:": { message: t.decisionGone },
  };
}

// An owner or admin appeals a moderation decision on their organisation (FR-S1 AC9, AC12). The database checks the role,
// the window, the one appeal per decision and two-step verification; a session that lost aal2 confirms it again and
// returns to the decision.
export async function submitAppeal(input: AppealInput): Promise<AppealResult> {
  const lang = await requestLang();
  const parsed = appealInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { decision, grounds } = parsed.data;
  await requireUser(lang);
  const known = refusals(lang);
  if (!(await isReleased("release_partner_directories"))) return known["CHARA_FORBIDDEN:release_off"];

  const path = appealPath(lang, decision);
  const { error } = await (await createClient()).rpc("submit_appeal", { p_action: decision, p_grounds: grounds });
  if (error) {
    if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(lang, path));
    const refusal = known[`${error.message}:${error.details ?? ""}`];
    if (refusal) return refusal;
    console.error("Lodging an appeal failed", { code: error.code, message: /^CHARA_[A-Z_]+$/.test(error.message) ? error.message : undefined });
    return { message: errorMessages(lang).genericFailure };
  }
  revalidatePath(path);
  revalidatePath(appealsPath(lang));
  return { done: true };
}
