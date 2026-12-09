"use server";

import { revalidatePath, updateTag } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { INDUSTRIES_TAG } from "@/lib/dal/reference";
import { requirePlatformRole } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
import { adminPath } from "@/lib/routes";
import { industryInputSchema, searchWords, SEARCH_WORD_MAX, type IndustryInput } from "@/lib/validation/industries";
import { fieldErrors } from "@/lib/validation/sign-up";

// Renames an industry and sets its search words, or adds one when the code is empty. Every industry list shows the
// change at once.
export async function saveIndustry(input: IndustryInput): Promise<AdminResult> {
  const parsed = industryInputSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(defaultLocale, ["admin"]);
  const path = adminPath(defaultLocale, "industries");
  const { error } = await (await adminClient()).rpc("admin_save_industry", {
    p_code: parsed.data.code,
    p_name: parsed.data.name,
    p_synonyms: searchWords(parsed.data.searchWords),
  });
  if (error) {
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:name": { errors: { name: "Enter a name of 2 to 120 characters." } },
      "CHARA_INVALID_INPUT:synonyms": { errors: { searchWords: `Each search word can have at most ${SEARCH_WORD_MAX} characters.` } },
      "CHARA_CONFLICT:name": { errors: { name: "Another industry already has this name." } },
      "CHARA_LIMIT_REACHED:industries": { message: "No more industries can be added: the four free codes are in use." },
    });
  }
  updateTag(INDUSTRIES_TAG);
  revalidatePath(path);
  return { done: true };
}
