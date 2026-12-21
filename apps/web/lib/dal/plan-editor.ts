import "server-only";
import type { Json } from "@chara-pinnacle/db-types";
import { headers } from "next/headers";
import * as z from "zod";
import { adminClient, failure } from "@/lib/dal/admin";
import { callBillingFunction, type FunctionRefusal } from "@/lib/dal/billing";
import { env } from "@/lib/env";
import { serverEnv } from "@/lib/env.server";
import type { Locale } from "@/lib/i18n/locale";
import { planCatalogueMessages } from "@/lib/i18n/messages/admin/plan-catalogue";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { settingLabelMessages } from "@/lib/i18n/messages/admin/setting-labels";
import {
  editorFeatureSchema,
  editorLimitSchema,
  type EditorPlan,
  type SettingRule,
} from "@/lib/validation/plan-editor";

// The reads of the plan editor (FR-R2): every plan with every key of its type, the history of a plan from the audit log,
// the limit overrides, the organisations that may get one and the editable settings. Each RPC asks for a Platform
// Administrator at aal2 itself.

// The label of a limit, feature or setting in the page's language, by its key. English reads the catalogue row itself, which
// a migration may reword; a key without a translation keeps the row's label too.
function catalogueLabel(labels: Readonly<Record<string, string>>, key: string, label: string, lang: Locale): string {
  return lang !== "en" && Object.hasOwn(labels, key) ? labels[key] : label;
}

const limitsSchema = z.array(editorLimitSchema);
const featuresSchema = z.array(editorFeatureSchema);

export async function listEditorPlans(lang: Locale): Promise<EditorPlan[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_plans");
  if (error) throw failure("The plans", error);
  const { limits, features } = planCatalogueMessages(lang);
  return data.map((row) => ({
    code: row.code,
    orgType: row.org_type,
    name: row.name,
    priceMinor: row.price_minor,
    currency: row.currency,
    trialDays: row.trial_days,
    isPublic: row.is_public,
    contactSales: row.contact_sales,
    limits: limitsSchema.parse(row.limits).map((limit) => ({ ...limit, label: catalogueLabel(limits, limit.key, limit.label, lang) })),
    features: featuresSchema.parse(row.features).map((feature) => ({ ...feature, label: catalogueLabel(features, feature.key, feature.label, lang) })),
  }));
}

export type PlanHistoryRow = {
  id: number;
  createdAt: string;
  actorName: string | null;
  table: string;
  operation: string;
  field: string;
  before: Json;
  after: Json;
  reason: string | null;
};

type HistoryKey = { limit: string | null; feature: string | null; label: string | null };

// The field a history row names: the label of the limit or feature (its key when the key left the catalogue), else the
// plan columns that changed.
function historyField(table: string | null, key: HistoryKey, after: Json, before: Json, lang: Locale): string {
  const catalogue = planCatalogueMessages(lang);
  if (key.limit) return catalogueLabel(catalogue.limits, key.limit, key.label ?? key.limit, lang);
  if (key.feature) return catalogueLabel(catalogue.features, key.feature, key.label ?? key.feature, lang);
  const t = planPageMessages(lang);
  const changed = after && typeof after === "object" && !Array.isArray(after) ? after : before;
  const columns = changed && typeof changed === "object" && !Array.isArray(changed) ? Object.keys(changed) : [];
  if (table === "plans" && columns.length > 0 && columns.length <= 3) {
    const names: Readonly<Record<string, string>> = t.fieldNames;
    return columns.map((column) => (Object.hasOwn(names, column) ? names[column] : column)).join(", ");
  }
  return table === "plan_provider_refs" ? t.providerReferences : t.plan;
}

export async function listPlanHistory(code: string, lang: Locale): Promise<PlanHistoryRow[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_plan_history", { p_code: code, p_limit: 100 });
  if (error) throw failure("The plan history", error);
  return data.map((row) => ({
    id: row.id,
    createdAt: row.created_at,
    actorName: row.actor_name ?? null,
    table: row.table_name ?? "",
    operation: row.operation ?? "",
    field: historyField(
      row.table_name ?? null,
      { limit: row.limit_key ?? null, feature: row.feature_key ?? null, label: row.label ?? null },
      row.after,
      row.before,
      lang,
    ),
    before: row.before,
    after: row.after,
    reason: row.reason ?? null,
  }));
}

export type OverrideRow = {
  organizationId: string;
  organizationName: string;
  planCode: string;
  limitKey: string;
  limitLabel: string;
  value: number;
  planLimit: number | null;
  expiresAt: string | null;
  expired: boolean;
  reason: string | null;
};

export async function listLimitOverrides(lang: Locale): Promise<OverrideRow[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_limit_overrides");
  if (error) throw failure("The limit overrides", error);
  const { limits } = planCatalogueMessages(lang);
  return data.map((row) => ({
    organizationId: row.organization_id,
    organizationName: row.organization_name,
    planCode: row.plan_code,
    limitKey: row.limit_key,
    limitLabel: catalogueLabel(limits, row.limit_key, row.limit_label ?? row.limit_key, lang),
    value: row.limit_value,
    planLimit: row.plan_limit ?? null,
    expiresAt: row.expires_at ?? null,
    expired: row.expired,
    reason: row.reason ?? null,
  }));
}

export type EnterpriseOrganization = { id: string; displayName: string; orgType: EditorPlan["orgType"]; planCode: string };

export async function listEnterpriseOrganizations(): Promise<EnterpriseOrganization[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_enterprise_organizations");
  if (error) throw failure("The Enterprise organisations", error);
  return data.map((row) => ({ id: row.id, displayName: row.display_name, orgType: row.org_type, planCode: row.plan_code }));
}

const valueTypeSchema = z.enum(["integer", "boolean", "text", "email"]);

export async function listEditableSettings(lang: Locale): Promise<SettingRule[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_settings");
  if (error) throw failure("The settings", error);
  const labels = settingLabelMessages(lang);
  return data.map((row) => ({
    key: row.key,
    label: catalogueLabel(labels, row.key, row.label, lang),
    value: row.value ?? "",
    valueType: valueTypeSchema.parse(row.value_type),
    min: row.min ?? null,
    max: row.max ?? null,
    releaseFeature: row.release_feature ?? null,
    releaseGaps: row.release_gaps ?? null,
  }));
}

export type PriceChangeAnswer = { done: true } | { refusal: FunctionRefusal };

// A price change (FR-R2 AC8) runs in the billing-plan-price function: it creates the new price at the provider and records
// it, both with the administrator's own token. The request id goes along so the audit row names the request.
export async function requestPlanPrice(body: { plan_code: string; price_minor: number; reason: string }): Promise<PriceChangeAnswer> {
  const endpoint = serverEnv().BILLING_PLAN_PRICE_ENDPOINT ?? `${env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/billing-plan-price`;
  const requestId = (await headers()).get("x-request-id");
  const result = await callBillingFunction(
    endpoint,
    body,
    z.object({ price_minor: z.literal(body.price_minor) }),
    requestId ? { "x-request-id": requestId } : {},
  );
  return "data" in result ? { done: true } : result;
}
