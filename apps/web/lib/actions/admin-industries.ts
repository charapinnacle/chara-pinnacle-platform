"use server";

import { revalidatePath, updateTag } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { INDUSTRIES_TAG } from "@/lib/dal/reference";
import { requirePlatformRole } from "@/lib/dal/session";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { industryInputSchema, searchWords, SEARCH_WORD_MAX, type IndustryInput } from "@/lib/validation/industries";
import { fieldErrors } from "@/lib/validation/sign-up";

// Renames an industry and sets its search words, or adds one when the code is empty. Every industry list shows the
// change at once.
export async function saveIndustry(input: IndustryInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = industryInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "industries");
  const { error } = await (await adminClient()).rpc("admin_save_industry", {
    p_code: parsed.data.code,
    p_name: parsed.data.name,
    p_synonyms: searchWords(parsed.data.searchWords),
  });
  if (error) {
    const t = referenceDataMessages(lang);
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:name": { errors: { name: t.errors.nameLength } },
      "CHARA_INVALID_INPUT:synonyms": { errors: { searchWords: t.errors.wordTooLong(SEARCH_WORD_MAX) } },
      "CHARA_CONFLICT:name": { errors: { name: t.industries.nameTaken } },
      "CHARA_LIMIT_REACHED:industries": { message: t.industries.limitReached },
    });
  }
  updateTag(INDUSTRIES_TAG);
  revalidatePath(path);
  return { done: true };
}
