"use server";

import { revalidatePath, updateTag } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { OCCUPATIONS_TAG } from "@/lib/dal/reference";
import { requirePlatformRole } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
import { adminPath } from "@/lib/routes";
import { searchWords, SEARCH_WORD_MAX } from "@/lib/validation/industries";
import { occupationInputSchema, type OccupationInput } from "@/lib/validation/occupations";
import { fieldErrors } from "@/lib/validation/sign-up";

// Renames an occupation and sets its search words. Every occupation list shows the change at once.
export async function saveOccupation(input: OccupationInput): Promise<AdminResult> {
  const parsed = occupationInputSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(defaultLocale, ["admin"]);
  const path = adminPath(defaultLocale, "occupations");
  const { error } = await (await adminClient()).rpc("admin_save_occupation", {
    p_code: parsed.data.code,
    p_label: parsed.data.name,
    p_synonyms: searchWords(parsed.data.searchWords),
  });
  if (error) {
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:name": { errors: { name: "Enter a name of 2 to 120 characters." } },
      "CHARA_INVALID_INPUT:synonyms": { errors: { searchWords: `Each search word can have at most ${SEARCH_WORD_MAX} characters.` } },
      "CHARA_CONFLICT:name": { errors: { name: "Another occupation already has this name." } },
    });
  }
  updateTag(OCCUPATIONS_TAG);
  revalidatePath(path);
  return { done: true };
}
