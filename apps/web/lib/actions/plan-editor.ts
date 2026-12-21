"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requestPlanPrice } from "@/lib/dal/plan-editor";
import { requirePlatformRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { settingMessages } from "@/lib/i18n/messages/admin/settings";
import { requestLang } from "@/lib/i18n/server";
import { adminPath, mfaPath } from "@/lib/routes";
import {
  expiryInstant,
  gapLines,
  overrideInputSchema,
  priceChangeInputSchema,
  removeOverrideInputSchema,
  savePlanInputSchema,
  settingInputSchema,
  type OverrideInput,
  type PriceChangeInput,
  type SavePlanInput,
  type SettingInput,
} from "@/lib/validation/plan-editor";
import { fieldErrors } from "@/lib/validation/sign-up";

const reason = (lang: Locale) => ({ "CHARA_INVALID_INPUT:reason": { errors: { reason: planPageMessages(lang).errors.reason } } });

// The changes of one plan edit (FR-R2 AC10) as one call: the database saves them all or none, and refuses them when a
// value shown in the dialog is no longer current.
export async function savePlan(input: SavePlanInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = savePlanInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const { code, plan, limits, features, reason: why } = parsed.data;
  const path = adminPath(lang, "plans");
  const fields = (row: { name: string; isPublic: boolean; trialDays: number }) => ({
    name: row.name,
    is_public: row.isPublic,
    trial_days: row.trialDays,
  });
  const { error } = await (await adminClient()).rpc("admin_update_plan_bundle", {
    p_code: code,
    p_changes: {
      plan: plan ? { ...fields(plan), expected: fields(plan.expected) } : null,
      limits: limits.map(({ key, value, expected }) => ({ key, value, expected })),
      features: features.map(({ key, enabled, expected }) => ({ key, enabled, expected })),
    },
    p_reason: why,
  });
  if (error) {
    const t = planPageMessages(lang).errors;
    const form = planMessages(lang).errors;
    return adminRefusal(error, path, {
      ...reason(lang),
      "CHARA_INVALID_INPUT:name": { errors: { name: form.nameLength } },
      "CHARA_INVALID_INPUT:trial_days": { errors: { trialDays: form.trialDays } },
      "CHARA_INVALID_INPUT:is_public": { errors: { isPublic: t.paidOnlyPublic } },
      "CHARA_INVALID_INPUT:limit_value": { message: t.limitValue },
      "CHARA_INVALID_INPUT:plan_code": { message: t.planGone },
      "CHARA_INVALID_INPUT:unknown_limit_key": { message: t.unknownLimit },
      "CHARA_INVALID_INPUT:unknown_feature_key": { message: t.unknownFeature },
      CHARA_CONFLICT: { message: t.conflict },
    });
  }
  revalidatePath(path);
  return { done: true };
}

function priceRefusals(lang: Locale): Record<string, AdminResult> {
  const t = planPageMessages(lang).errors;
  const form = planMessages(lang).errors;
  return {
    reason: { errors: { reason: t.reason } },
    price_minor: { errors: { amount: form.amountRange } },
    price_unchanged: { errors: { amount: form.samePrice } },
    free_plan: { message: t.freePlan },
    plan_code: { message: t.planGone },
    plan_not_synced: { message: t.notSynced },
    price_ref: { message: t.priceRef },
  };
}

// A new price of a paid plan (FR-R2 AC8, AC9): billing-plan-price creates it at the payment provider and records it. It
// applies to new subscriptions; existing subscribers keep their price until the provider moves them.
export async function changePlanPrice(input: PriceChangeInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = priceChangeInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "plans");
  const answer = await requestPlanPrice({ plan_code: parsed.data.code, price_minor: parsed.data.priceMinor, reason: parsed.data.reason });
  if ("done" in answer) {
    revalidatePath(path);
    return { done: true };
  }
  const { status, reason: refused, field } = answer.refusal;
  if (status === 401 || refused === "aal2_required") redirect(mfaPath(lang, path));
  if (status === 403) return { message: adminMessages(lang).notAllowed };
  return priceRefusals(lang)[refused ?? field ?? ""] ?? { message: planPageMessages(lang).errors.priceFailure };
}

// An individual limit for an organisation on an Enterprise plan until the start of the chosen day (FR-R2 AC5).
export async function setLimitOverride(input: OverrideInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = overrideInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const { organizationId, limitKey, value, expiresOn, reason: why } = parsed.data;
  const path = adminPath(lang, "plans/overrides");
  const { error } = await (await adminClient()).rpc("admin_set_limit_override", {
    p_org: organizationId,
    p_limit_key: limitKey,
    p_value: value,
    p_expires_at: expiryInstant(expiresOn),
    p_reason: why,
  });
  if (error) {
    const t = planPageMessages(lang).errors;
    const form = planMessages(lang).errors;
    return adminRefusal(error, path, {
      ...reason(lang),
      "CHARA_FORBIDDEN:override_enterprise_only": { errors: { organizationId: t.enterpriseOnly } },
      "CHARA_INVALID_INPUT:unknown_limit_key": { errors: { limitKey: t.limitNotForOrganisation } },
      "CHARA_INVALID_INPUT:limit_value": { errors: { value: form.limitRange } },
      "CHARA_INVALID_INPUT:expires_at": { errors: { expiresOn: form.futureDay } },
      CHARA_NOT_FOUND: { errors: { organizationId: t.organisationGone } },
    });
  }
  revalidatePath(path);
  return { done: true };
}

export async function removeLimitOverride(input: { organizationId: string; limitKey: string; reason: string }): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = removeOverrideInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "plans/overrides");
  const { error } = await (await adminClient()).rpc("admin_remove_limit_override", {
    p_org: parsed.data.organizationId,
    p_limit_key: parsed.data.limitKey,
    p_reason: parsed.data.reason,
  });
  if (error) {
    return adminRefusal(error, path, { ...reason(lang), CHARA_NOT_FOUND: { message: planPageMessages(lang).errors.overrideGone } });
  }
  revalidatePath(path);
  return { done: true };
}

// One allow-listed platform setting (FR-R2 AC7); switching a release_* setting on puts that release live.
export async function saveSetting(input: SettingInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = settingInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  await requirePlatformRole(lang, ["admin"]);
  const path = adminPath(lang, "settings");
  const { error } = await (await adminClient()).rpc("admin_set_setting", {
    p_key: parsed.data.key,
    p_value: parsed.data.value,
    p_reason: parsed.data.reason,
  });
  if (error) {
    const t = settingMessages(lang).errors;
    if (error.message === "CHARA_FORBIDDEN" && error.details === "release_legal_gaps") {
      const documents = gapLines(error.hint ? error.hint.split(",") : [], lang);
      return { message: t.releaseBlocked(documents.join("; ")) };
    }
    return adminRefusal(error, path, {
      ...reason(lang),
      "CHARA_INVALID_INPUT:value": { errors: { value: t.outsideRule } },
      "CHARA_FORBIDDEN:setting_not_editable": { message: t.notEditable },
    });
  }
  revalidatePath(path);
  return { done: true };
}
