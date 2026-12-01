"use server";

import { revalidatePath } from "next/cache";
import { GENERIC_FAILURE } from "@/lib/auth-errors";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { defaultLocale } from "@/lib/i18n/locale";
import { settingsPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { displayNameSchema, type DisplayNameInput } from "@/lib/validation/account";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

// The name a company user shows as (set_display_name); a blank name clears it.
export async function saveDisplayName(input: DisplayNameInput): Promise<{ message?: string; errors?: FieldErrors }> {
  const parsed = displayNameSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requireUser(defaultLocale);
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_display_name", { p_name: parsed.data.name });
  if (error) {
    if (error.details === "name") return { errors: { name: "Use 100 characters or fewer." } };
    if (error.message === "CHARA_FORBIDDEN") return { message: GENERIC_FAILURE };
    return { message: faultMessage(logFault("Saving the display name", error)) };
  }
  revalidatePath(settingsPath(defaultLocale), "layout");
  return {};
}
