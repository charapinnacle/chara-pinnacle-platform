"use server";

import { revalidatePath, updateTag } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { OCCUPATIONS_TAG } from "@/lib/dal/reference";
import { requirePlatformRole } from "@/lib/dal/session";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { searchWords, SEARCH_WORD_MAX } from "@/lib/validation/industries";
import { occupationInputSchema, type OccupationInput } from "@/lib/validation/occupations";
import { fieldErrors } from "@/lib/validation/sign-up";

// Renames an occupation and sets its search words. Every occupation list shows the change at once.
export async function saveOccupation(input: OccupationInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = occupationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "occupations");
  const { error } = await (await adminClient()).rpc("admin_save_occupation", {
    p_code: parsed.data.code,
    p_label: parsed.data.name,
    p_synonyms: searchWords(parsed.data.searchWords),
  });
  if (error) {
    const t = referenceDataMessages(lang);
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:name": { errors: { name: t.errors.nameLength } },
      "CHARA_INVALID_INPUT:synonyms": { errors: { searchWords: t.errors.wordTooLong(SEARCH_WORD_MAX) } },
      "CHARA_CONFLICT:name": { errors: { name: t.occupations.nameTaken } },
    });
  }
  updateTag(OCCUPATIONS_TAG);
  revalidatePath(path);
  return { done: true };
}
