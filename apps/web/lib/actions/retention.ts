"use server";

import { revalidatePath } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { retentionMessages } from "@/lib/i18n/messages/admin/retention";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { retentionInputSchema, type RetentionInput } from "@/lib/validation/retention";
import { fieldErrors } from "@/lib/validation/sign-up";

// One retention period with a reason (FR-S3 AC1, AC10). The daily retention run reads the new period the next time.
export async function saveRetentionPolicy(input: RetentionInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = retentionInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "retention");
  const { error } = await (await adminClient()).rpc("admin_set_retention_policy", {
    p_entity: parsed.data.entity,
    p_days: parsed.data.days,
    p_reason: parsed.data.reason,
  });
  if (error) {
    const t = retentionMessages(lang).errors;
    const days = { errors: { days: t.days } };
    if (error.code === "23514") return days;
    return adminRefusal(error, path, {
      "CHARA_INVALID_INPUT:reason": { errors: { reason: t.reason } },
      "CHARA_INVALID_INPUT:days": days,
      "CHARA_FORBIDDEN:retention_not_editable": { message: t.notEditable },
    });
  }
  revalidatePath(path);
  return { done: true };
}
