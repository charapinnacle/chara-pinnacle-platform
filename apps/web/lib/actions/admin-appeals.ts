"use server";

import { revalidatePath } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { appealsMessages } from "@/lib/i18n/messages/admin/appeals";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { statementSchema } from "@/lib/validation/admin";
import { appealDecisionInputSchema, type AppealDecisionInput } from "@/lib/validation/appeal";
import { fieldErrors } from "@/lib/validation/sign-up";

// A second Trust & Safety Administrator decides an appeal (FR-S1 AC9): uphold, or restore what the decision took away, with
// the statement of reasons the appellant is sent. The database refuses the administrator who took the decision.
export async function decideAppeal(input: AppealDecisionInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = appealDecisionInputSchema.extend({ reason: statementSchema(lang) }).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { id, outcome, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const path = adminPath(lang, `appeals/${id}`);
  const { error } = await (await adminClient()).rpc("decide_appeal", { p_appeal: id, p_outcome: outcome, p_reasons: reason });
  if (error) {
    const t = appealsMessages(lang);
    return adminRefusal(error, path, {
      "CHARA_FORBIDDEN:same_reviewer": { message: t.ownDecision },
      "CHARA_FORBIDDEN:own_organization": { message: t.refusals.ownOrganization },
      "CHARA_FORBIDDEN:release_off": { message: t.refusals.closed },
      "CHARA_INVALID_STATE:upheld": { message: t.refusals.changed(t.statuses.upheld) },
      "CHARA_INVALID_STATE:restored": { message: t.refusals.changed(t.statuses.restored) },
      "CHARA_INVALID_INPUT:reason": { errors: { reason: t.refusals.reasonLength } },
      "CHARA_INVALID_INPUT:outcome": { message: t.refusals.chooseOutcome },
    });
  }
  revalidatePath(path);
  revalidatePath(adminPath(lang, "appeals"));
  return { done: true };
}
