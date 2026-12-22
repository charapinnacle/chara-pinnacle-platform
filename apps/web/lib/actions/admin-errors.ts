import type { PostgrestError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { pathLocale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { mfaPath } from "@/lib/routes";
import type { FieldErrors } from "@/lib/validation/sign-up";

export type AdminResult = { message?: string; errors?: FieldErrors; done?: true };

// What the person is told for a refusal of the database, by the code and the detail it carries ("CHARA_FORBIDDEN:own_account",
// or the code alone), in the language of the page the action returns to. Two-step verification can lapse between loading a
// page and acting on it; the person is sent to confirm it again and returns to the page. Anything not listed is logged with
// its code, and with its message only when the message is one of ours (CHARA_...), and shown as a failure.
export function adminRefusal(error: PostgrestError, returnTo: string, known: Record<string, AdminResult> = {}): AdminResult {
  const lang = pathLocale(returnTo);
  if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") {
    redirect(mfaPath(lang, returnTo));
  }
  const listed = known[`${error.message}:${error.details}`] ?? known[error.message];
  if (listed) return listed;
  if (error.message === "CHARA_FORBIDDEN") return { message: adminMessages(lang).notAllowed };
  if (error.message === "CHARA_NOT_FOUND") return { message: adminMessages(lang).noLongerExists };
  console.error("Administration action failed", { code: error.code, message: /^CHARA_[A-Z_]+$/.test(error.message) ? error.message : undefined });
  return { message: errorMessages(lang).genericFailure };
}
