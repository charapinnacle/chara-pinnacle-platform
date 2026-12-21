"use server";

import { revalidatePath } from "next/cache";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { suspensionsMessages } from "@/lib/i18n/messages/admin/suspensions";
import { vacancyModerationMessages } from "@/lib/i18n/messages/admin/vacancy-moderation";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { jobModerationInputSchema, moderationInputSchema, type ModerationForm } from "@/lib/validation/admin";
import { fieldErrors } from "@/lib/validation/sign-up";

type Input = ModerationForm & { target: "user" | "organization"; id: string; to: "suspended" | "active" };

const FUNCTIONS = {
  user: { suspended: "suspend_user", active: "reinstate_user" },
  organization: { suspended: "suspend_organization", active: "reinstate_organization" },
} as const;

// A suspension and a reinstatement are one call each, so the database decides which of two simultaneous submissions wins.
export async function changeStanding(input: Input): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = moderationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { target, id, to, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const supabase = await adminClient();
  const path = adminPath(lang, target === "user" ? `users/${id}` : `organizations/${id}`);
  const { error } =
    target === "user"
      ? await supabase.rpc(FUNCTIONS.user[to], { p_user_id: id, p_reason: reason })
      : await supabase.rpc(FUNCTIONS.organization[to], { p_org: id, p_reason: reason });
  if (error) {
    const t = suspensionsMessages(lang);
    return adminRefusal(error, path, {
      CHARA_INVALID_STATE: { message: t.already[target][to] },
      "CHARA_INVALID_INPUT:reason": { errors: { reason: t.reasonLength } },
      "CHARA_FORBIDDEN:staff_account": { message: t.staffAccount },
    });
  }
  revalidatePath(path);
  return { done: true };
}

type JobInput = ModerationForm & { id: string; action: "hide" | "unhide" };

// The database locks the vacancy, so of two simultaneous hides one is refused with the state the other left.
export async function moderateJob(input: JobInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = jobModerationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { id, action, reason } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);

  const path = adminPath(lang, `moderation/${id}`);
  const { error } = await (await adminClient()).rpc("moderate_job", { p_job: id, p_action: action, p_reason: reason });
  if (error) {
    const t = vacancyModerationMessages(lang);
    return adminRefusal(error, path, {
      "CHARA_INVALID_STATE:hidden": { message: t.alreadyHidden },
      "CHARA_INVALID_STATE:visible": { message: t.notHidden },
      "CHARA_INVALID_STATE:org_suspended": { message: t.hiddenWithOrganisation },
      "CHARA_INVALID_INPUT:reason": { errors: { reason: t.reasonLength } },
    });
  }
  revalidatePath(path);
  return { done: true };
}
