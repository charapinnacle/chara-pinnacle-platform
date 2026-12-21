import "server-only";
import * as z from "zod";
import {
  limitPrompt,
  shownLimit,
  unenforcedAllowance,
  type OrganizationType,
  type OrgUsage,
  type PlanAllowance,
  type UsagePrompt,
} from "@/lib/billing/limits";
import { listPublicPlans } from "@/lib/dal/pricing";
import { type Locale } from "@/lib/i18n/locale";
import { createClient } from "@/lib/supabase/server";

const usageSchema = z.array(
  z.object({
    limit_key: z.string(),
    used: z.number().int(),
    limit_value: z.number().int().nullable(),
    applies: z.boolean(),
    period_resets_at: z.string().nullable(),
    plan_name: z.string().nullable(),
  }),
);

// The usage and limits of the organisation for its type (FR-R1), as any accepted member reads them through org_usage;
// only the keys named, so that a page section waits for its own table only.
export async function getOrgUsage(organizationId: string, keys: readonly string[]): Promise<OrgUsage> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("org_usage", { p_org: organizationId, p_keys: [...keys] });
  if (error) throw new Error("The usage of the organisation could not be loaded", { cause: error });
  const rows = usageSchema.parse(data);
  return {
    planName: rows[0]?.plan_name ?? null,
    items: Object.fromEntries(
      rows.map((row) => [
        row.limit_key,
        { used: row.used, limit: shownLimit(row.limit_key, row.limit_value), applies: row.applies, resetsAt: row.period_resets_at },
      ]),
    ),
  };
}

// The prompts of the given limit keys: the usage once, and the plans of a partner's type to compare, in the page's language.
export async function getUsagePrompts<K extends string>(
  organizationId: string,
  type: OrganizationType,
  keys: readonly K[],
  lang: Locale,
): Promise<Record<K, UsagePrompt | null>> {
  const [usage, plans] = await Promise.all([
    getOrgUsage(organizationId, keys),
    type === "employer" ? null : listPublicPlans(type),
  ]);
  return Object.fromEntries(keys.map((key) => [key, limitPrompt(usage, key, type, plans, lang)])) as Record<K, UsagePrompt | null>;
}

// The plan limits of the given keys that are not enforced yet, which a form warns beyond.
export async function getUnenforcedAllowances<K extends string>(
  organizationId: string,
  keys: readonly K[],
): Promise<Record<K, PlanAllowance | null>> {
  const usage = await getOrgUsage(organizationId, keys);
  return Object.fromEntries(keys.map((key) => [key, unenforcedAllowance(usage, key)])) as Record<K, PlanAllowance | null>;
}
