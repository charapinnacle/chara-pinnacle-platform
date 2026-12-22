"use server";

import { revalidatePath } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { workforceHiringRulesMessages } from "@/lib/i18n/messages/network/workforce-hiring-rules";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { deleteRuleInputSchemaIn, NOTICE_MAX, NOTICE_MIN, REFERENCE_MAX, ruleFormSchemaIn, type RuleForm } from "@/lib/validation/direct-hiring-rules";
import { fieldErrors } from "@/lib/validation/sign-up";

const reasonRefusal = (lang: Locale) => ({
  "CHARA_INVALID_INPUT:reason": { errors: { reason: workforceHiringRulesMessages(lang).errors.reasonRange } },
});

const SEGMENT = "direct-hiring-rules";

// Creates the rule of a source and destination, or changes the one that exists (FR-Q5 AC1, AC3). The database checks the
// input again and names the field it refuses. A save with the values the rule already has writes nothing and says so.
export async function saveDirectHiringRule(input: RuleForm): Promise<AdminResult> {
  const lang = await requestLang();
  const t = workforceHiringRulesMessages(lang);
  const parsed = ruleFormSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, SEGMENT);
  const { sourceCountry, destinationCountry, rule, notice, legalOpinionRef, reason } = parsed.data;
  const { data: changed, error } = await (await adminClient()).rpc("admin_upsert_direct_hiring_rule", {
    p_source: sourceCountry,
    p_destination: destinationCountry === "" ? undefined : destinationCountry,
    p_rule: rule,
    p_notice: notice,
    p_legal_opinion_ref: legalOpinionRef,
    p_reason: reason,
  });
  if (error) {
    return adminRefusal(error, path, {
      ...reasonRefusal(lang),
      "CHARA_INVALID_INPUT:source_country": { errors: { sourceCountry: t.errors.chooseCountry } },
      "CHARA_INVALID_INPUT:destination_country": { errors: { destinationCountry: t.errors.otherDestination } },
      "CHARA_INVALID_INPUT:rule": { errors: { rule: t.errors.chooseRule } },
      "CHARA_INVALID_INPUT:notice": { errors: { notice: t.errors.noticeRange(NOTICE_MIN, NOTICE_MAX) } },
      "CHARA_INVALID_INPUT:legal_opinion_ref": { errors: { legalOpinionRef: t.errors.referenceRange(REFERENCE_MAX) } },
    });
  }
  if (!changed) return { message: t.unchanged };
  revalidatePath(path);
  return { done: true };
}

// Deletes a rule (FR-Q5 AC12): its source country, or pair, returns to the next rule that applies or to the default.
export async function deleteDirectHiringRule(input: { id: string; reason: string }): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = deleteRuleInputSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, SEGMENT);
  const { error } = await (await adminClient()).rpc("admin_delete_direct_hiring_rule", { p_rule: parsed.data.id, p_reason: parsed.data.reason });
  if (error) {
    return adminRefusal(error, path, { ...reasonRefusal(lang), CHARA_NOT_FOUND: { message: workforceHiringRulesMessages(lang).errors.alreadyDeleted } });
  }
  revalidatePath(path);
  return { done: true };
}
