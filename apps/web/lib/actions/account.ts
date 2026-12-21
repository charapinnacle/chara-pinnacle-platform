"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { settingsFormMessages } from "@/lib/i18n/messages/worker/settings-forms";
import { requestLang } from "@/lib/i18n/server";
import { settingsPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { displayNameSchema, type DisplayNameInput } from "@/lib/validation/account";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

// The name a company user shows as (set_display_name); a blank name clears it.
export async function saveDisplayName(input: DisplayNameInput): Promise<{ message?: string; errors?: FieldErrors }> {
  const lang = await requestLang();
  const parsed = displayNameSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requireUser(lang);
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_display_name", { p_name: parsed.data.name });
  if (error) {
    if (error.details === "name") return { errors: { name: settingsFormMessages(lang).displayName.tooLong } };
    if (error.message === "CHARA_FORBIDDEN") return { message: errorMessages(lang).genericFailure };
    return { message: faultMessage(logFault("Saving the display name", error), lang) };
  }
  revalidatePath(settingsPath(lang), "layout");
  return {};
}
