import * as z from "zod";
import type { OrganizationType } from "@/lib/billing/limits";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { settingMessages } from "@/lib/i18n/messages/admin/settings";
import { staffReasonSchemaIn } from "@/lib/validation/admin";

// The plan, limit, feature, override and settings editor (FR-R2). The bounds mirror the editor RPCs, which check them
// again: limits and overrides 0 to 1,000,000 (null is unlimited for a plan limit), trial length 0 to 365 days, plan names
// 1 to 60 characters, a reason of 10 to 500 characters.

export const LIMIT_MAX = 1_000_000;

export const organizationTypes = ["employer", "recruitment_company", "staffing_company"] as const satisfies readonly OrganizationType[];

export const editorLimitSchema = z.object({
  key: z.string(),
  label: z.string(),
  period: z.enum(["none", "month"]),
  value: z.number().int().nullable(),
  defined: z.boolean(),
});

export const editorFeatureSchema = z.object({ key: z.string(), label: z.string(), enabled: z.boolean() });

export type EditorLimit = z.infer<typeof editorLimitSchema>;
export type EditorFeature = z.infer<typeof editorFeatureSchema>;

export type EditorPlan = {
  code: string;
  orgType: OrganizationType;
  name: string;
  priceMinor: number;
  currency: string;
  trialDays: number;
  isPublic: boolean;
  contactSales: boolean;
  limits: EditorLimit[];
  features: EditorFeature[];
};

const wholeNumber = /^\d{1,7}$/;

function inRange(value: string, max: number): boolean {
  return wholeNumber.test(value.trim()) && Number(value.trim()) <= max;
}

export const planFormSchema = byLang((lang) => {
  const t = planMessages(lang).errors;
  return z
    .object({
      name: z.string().trim().min(1, t.nameLength).max(60, t.nameLength),
      isPublic: z.boolean(),
      trialDays: z.string().refine((value) => inRange(value, 365), t.trialDays),
      limits: z.record(z.string(), z.object({ unlimited: z.boolean(), value: z.string() })),
      features: z.record(z.string(), z.boolean()),
      reason: staffReasonSchemaIn(lang),
    })
    .superRefine((values, ctx) => {
      for (const [key, limit] of Object.entries(values.limits)) {
        if (!limit.unlimited && !inRange(limit.value, LIMIT_MAX)) {
          ctx.addIssue({ code: "custom", path: ["limits", key, "value"], message: t.limitRange });
        }
      }
    });
});

export type PlanForm = z.input<ReturnType<typeof planFormSchema>>;
export type PlanFormOutput = z.output<ReturnType<typeof planFormSchema>>;

export function planFormValues(plan: EditorPlan): PlanForm {
  return {
    name: plan.name,
    isPublic: plan.isPublic,
    trialDays: String(plan.trialDays),
    limits: Object.fromEntries(plan.limits.map((limit) => [limit.key, { unlimited: limit.value === null, value: limit.value === null ? "" : String(limit.value) }])),
    features: Object.fromEntries(plan.features.map((feature) => [feature.key, feature.enabled])),
    reason: "",
  };
}

export function limitText(value: number | null, lang: Locale): string {
  return value === null ? planMessages(lang).unlimited : formatCount(value, lang);
}

// Whether an override value gives an organisation less than its plan (null means unlimited); an override may do that, but
// the administrator is told before saving.
export function lowersPlanLimit(planLimit: number | null | undefined, value: string): boolean {
  const next = /^\d+$/.test(value.trim()) ? Number(value.trim()) : null;
  if (next === null || planLimit === undefined) return false;
  return planLimit === null || next < planLimit;
}

export type PlanChange = { label: string; from: string; to: string };

type PlanFields = { name: string; isPublic: boolean; trialDays: number };

// Each change carries the value the dialog showed, so a save from a stale page is refused instead of overwriting.
export type PlanChanges = {
  plan: (PlanFields & { expected: PlanFields }) | null;
  limits: { key: string; value: number | null; expected: number | null }[];
  features: { key: string; enabled: boolean; expected: boolean }[];
  lines: PlanChange[];
};

// What a submitted edit changes, in the order of the dialog, with the lines the confirmation shows before anything is
// saved ("Job order responses per month: 10 → 12"). A value that is not changed is not sent.
export function planChanges(plan: EditorPlan, values: PlanFormOutput, lang: Locale): PlanChanges {
  const t = planMessages(lang);
  const visibility = (isPublic: boolean) => (isPublic ? t.public : t.notPublic);
  const lines: PlanChange[] = [];
  const trialDays = Number(values.trialDays.trim());
  if (values.name !== plan.name) lines.push({ label: t.fields.name, from: plan.name, to: values.name });
  if (values.isPublic !== plan.isPublic) {
    lines.push({ label: t.fields.visibility, from: visibility(plan.isPublic), to: visibility(values.isPublic) });
  }
  if (trialDays !== plan.trialDays) {
    lines.push({ label: t.fields.trialDays, from: formatCount(plan.trialDays, lang), to: formatCount(trialDays, lang) });
  }
  const planChanged = lines.length > 0;

  const limits = plan.limits.flatMap((limit) => {
    const entry = values.limits[limit.key];
    if (!entry) return [];
    const value = entry.unlimited ? null : Number(entry.value.trim());
    if (value === limit.value) return [];
    lines.push({ label: limit.label, from: limitText(limit.value, lang), to: limitText(value, lang) });
    return [{ key: limit.key, value, expected: limit.value }];
  });
  const features = plan.features.flatMap((feature) => {
    const enabled = values.features[feature.key] ?? feature.enabled;
    if (enabled === feature.enabled) return [];
    lines.push({ label: feature.label, from: feature.enabled ? t.on : t.off, to: enabled ? t.on : t.off });
    return [{ key: feature.key, enabled, expected: feature.enabled }];
  });

  const expected = { name: plan.name, isPublic: plan.isPublic, trialDays: plan.trialDays };
  return { plan: planChanged ? { name: values.name, isPublic: values.isPublic, trialDays, expected } : null, limits, features, lines };
}

export function changeLine(change: PlanChange, lang: Locale): string {
  return planMessages(lang).changeLine(change.label, change.from, change.to);
}

const planCodeSchema = z.string().regex(/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/).max(64);
const keySchema = z.string().regex(/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/).max(64);

const limitValueSchema = z.number().int().min(0).max(LIMIT_MAX).nullable();

export const savePlanInputSchema = byLang((lang) => {
  const t = planMessages(lang).errors;
  const planFieldsSchema = z.object({
    name: z.string().trim().min(1, t.nameLength).max(60, t.nameLength),
    isPublic: z.boolean(),
    trialDays: z.number().int().min(0).max(365),
  });
  return z
    .object({
      code: planCodeSchema,
      plan: planFieldsSchema.extend({ expected: planFieldsSchema }).nullable(),
      limits: z.array(z.object({ key: keySchema, value: limitValueSchema, expected: limitValueSchema })).max(50),
      features: z.array(z.object({ key: keySchema, enabled: z.boolean(), expected: z.boolean() })).max(50),
      reason: staffReasonSchemaIn(lang),
    })
    .refine((input) => input.plan !== null || input.limits.length > 0 || input.features.length > 0, {
      path: ["reason"],
      error: t.changeOne,
    });
});

export type SavePlanInput = z.input<ReturnType<typeof savePlanInputSchema>>;

// A price change (FR-R2 AC8): the new monthly amount of a paid plan, typed in euros with at most two decimals, from 1.00 to
// 100,000.00 (100 to 10,000,000 minor units, as billing-plan-price and admin_record_plan_price check it).
export const PRICE_MIN_MINOR = 100;
export const PRICE_MAX_MINOR = 10_000_000;
const amountPattern = /^\d{1,6}(\.\d{1,2})?$/;

// The amount typed in the form in minor units, or null when it is not an amount in range.
export function amountMinor(value: string): number | null {
  const amount = value.trim();
  if (!amountPattern.test(amount)) return null;
  const [whole, fraction = ""] = amount.split(".");
  const minor = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return minor >= PRICE_MIN_MINOR && minor <= PRICE_MAX_MINOR ? minor : null;
}

export function priceFormSchema(currentMinor: number, lang: Locale) {
  const t = planMessages(lang).errors;
  return z.object({
    amount: z.string().superRefine((value, ctx) => {
      const minor = amountMinor(value);
      if (minor === null) ctx.addIssue({ code: "custom", message: t.amountRange });
      else if (minor === currentMinor) ctx.addIssue({ code: "custom", message: t.samePrice });
    }),
    reason: staffReasonSchemaIn(lang),
  });
}

export type PriceForm = z.input<ReturnType<typeof priceFormSchema>>;

export const priceChangeInputSchema = byLang((lang) =>
  z.object({
    code: planCodeSchema,
    priceMinor: z.number().int().min(PRICE_MIN_MINOR).max(PRICE_MAX_MINOR),
    reason: staffReasonSchemaIn(lang),
  }),
);

export type PriceChangeInput = z.input<ReturnType<typeof priceChangeInputSchema>>;

// The expiry of an override is a calendar day after today (UTC); it applies until the start of that day.
const dayPattern = /^\d{4}-\d{2}-\d{2}$/;

export function isFutureDay(value: string, now = new Date()): boolean {
  const time = Date.parse(`${value}T00:00:00Z`);
  return dayPattern.test(value) && !Number.isNaN(time) && new Date(time).toISOString().startsWith(value) && time > now.getTime();
}

export function expiryInstant(day: string): string {
  return `${day}T00:00:00Z`;
}

export const overrideFormSchema = byLang((lang) => {
  const t = planMessages(lang).errors;
  return z.object({
    organizationId: z.uuid({ error: t.chooseOrganisation }),
    limitKey: z.string().min(1, t.chooseLimit),
    value: z.string().refine((value) => inRange(value, LIMIT_MAX), t.limitRange),
    expiresOn: z.string().refine((value) => isFutureDay(value), t.futureDay),
    reason: staffReasonSchemaIn(lang),
  });
});

export type OverrideForm = z.input<ReturnType<typeof overrideFormSchema>>;

export const overrideInputSchema = byLang((lang) =>
  z.object({
    organizationId: z.uuid(),
    limitKey: keySchema,
    value: z.number().int().min(0).max(LIMIT_MAX),
    expiresOn: z.string().refine((value) => isFutureDay(value), planMessages(lang).errors.futureDay),
    reason: staffReasonSchemaIn(lang),
  }),
);

export type OverrideInput = z.input<ReturnType<typeof overrideInputSchema>>;

export const removeOverrideFormSchema = byLang((lang) => z.object({ reason: staffReasonSchemaIn(lang) }));

export type RemoveOverrideForm = z.input<ReturnType<typeof removeOverrideFormSchema>>;

export const removeOverrideInputSchema = byLang((lang) =>
  removeOverrideFormSchema(lang).extend({ organizationId: z.uuid(), limitKey: keySchema }),
);

export type SettingRule = {
  key: string;
  label: string;
  value: string;
  valueType: "integer" | "boolean" | "text" | "email";
  min: number | null;
  max: number | null;
  releaseFeature: string | null;
  releaseGaps: string[] | null;
};

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// The value of a setting checked against its rule, as the database checks it: null when it is valid, else the message.
export function settingValueError(rule: Pick<SettingRule, "valueType" | "min" | "max">, raw: string, lang: Locale): string | null {
  const t = settingMessages(lang).errors;
  const value = raw.trim();
  if (rule.valueType === "integer") {
    const min = rule.min ?? 0;
    const max = rule.max ?? 0;
    return /^-?\d{1,9}$/.test(value) && Number(value) >= min && Number(value) <= max ? null : t.wholeNumber(min, max);
  }
  if (rule.valueType === "boolean") return value === "true" || value === "false" ? null : t.onOff;
  if (rule.valueType === "email") return value.length <= 254 && emailPattern.test(value) ? null : t.email;
  return value.length >= (rule.min ?? 1) && value.length <= (rule.max ?? 0) ? null : t.text(rule.min ?? 1, rule.max ?? 0);
}

export function settingFormSchema(rule: Pick<SettingRule, "valueType" | "min" | "max">, lang: Locale) {
  return z.object({
    value: z.string().superRefine((value, ctx) => {
      const message = settingValueError(rule, value, lang);
      if (message) ctx.addIssue({ code: "custom", message });
    }),
    reason: staffReasonSchemaIn(lang),
  });
}

export type SettingForm = z.input<ReturnType<typeof settingFormSchema>>;

export const settingInputSchema = byLang((lang) =>
  z.object({
    key: keySchema,
    value: z.string().max(1000),
    reason: staffReasonSchemaIn(lang),
  }),
);

export type SettingInput = z.input<ReturnType<typeof settingInputSchema>>;

export function settingValueText(rule: Pick<SettingRule, "valueType">, value: string, lang: Locale): string {
  const t = settingMessages(lang);
  if (rule.valueType === "boolean") return value === "true" ? t.on : t.off;
  return value === "" ? t.notSet : value;
}

// A release switch is a release_ setting; one with a release feature waits for its legal documents, one without (the
// data export, FR-S3) needs none.
export function isReleaseSwitch(rule: Pick<SettingRule, "key">): boolean {
  return rule.key.startsWith("release_");
}

// A release switch is how a release goes live (DATA_MODEL.md section 1); the legal documents that still stop it are named
// before the switch is turned on, and the database refuses the switch while there is one.
export function releaseWarning(rule: Pick<SettingRule, "releaseFeature" | "releaseGaps">, nextValue: string, lang: Locale): string[] {
  if (!rule.releaseFeature || nextValue !== "true") return [];
  return gapLines(rule.releaseGaps ?? [], lang);
}

// The documents of the go-live gate, from "slug:state" items (the settings list, or the hint of a refusal).
export function gapLines(gaps: readonly string[], lang: Locale): string[] {
  const t = settingMessages(lang);
  return gaps.map((gap) => {
    const [slug, state] = gap.split(":");
    return state === "draft" ? t.draft(slug) : t.notPublished(slug);
  });
}

// The rule of a setting in words, for the editor and the settings list.
export function ruleText(rule: Pick<SettingRule, "valueType" | "min" | "max">, lang: Locale): string {
  const t = settingMessages(lang).rules;
  if (rule.valueType === "integer") return t.wholeNumber(rule.min ?? 0, rule.max ?? 0);
  if (rule.valueType === "boolean") return t.onOff;
  if (rule.valueType === "email") return t.email;
  return t.text(rule.min ?? 1, rule.max ?? 0);
}
