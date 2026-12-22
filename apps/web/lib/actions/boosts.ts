"use server";

import { redirect } from "next/navigation";
import * as z from "zod";
import { paymentsAvailable } from "@/lib/dal/billing";
import { requestBoostCheckout } from "@/lib/dal/boosts";
import { requireOrgRole } from "@/lib/dal/session";
import { billingActionsMessages } from "@/lib/i18n/messages/company/billing-actions";
import { insightsBoostMessages } from "@/lib/i18n/messages/company/insights-boosts";
import { requestLang } from "@/lib/i18n/server";
import { boostPath, mfaPath } from "@/lib/routes";
import { slugSchema } from "@/lib/validation/team";

const inputSchema = z.object({ slug: slugSchema, sku: z.string().regex(/^[a-z0-9_]{1,64}$/) });

const REASONS: Record<string, keyof ReturnType<typeof insightsBoostMessages>["refusals"]> = {
  boosts_off: "boostsOff",
  unknown_product: "notSoldOnline",
  product_not_sold: "notSoldOnline",
  product_not_for_org_type: "otherType",
  not_listed: "notListed",
  organization_suspended: "suspended",
};

// The owner or an admin starts the one-time payment of a boost; the database checks the role, the second step, the listing,
// the product and the release switch again, and the boost exists only once the provider reports the payment.
export async function startBoostCheckout(slug: string, sku: string): Promise<{ message: string } | undefined> {
  const lang = await requestLang();
  const t = insightsBoostMessages(lang);
  const parsed = inputSchema.safeParse({ slug, sku });
  if (!parsed.success) return { message: t.failure };
  const back = boostPath(lang, parsed.data.slug);
  const { organization } = await requireOrgRole(lang, parsed.data.slug, "admin", { partner: true });
  if (!(await paymentsAvailable())) return { message: billingActionsMessages(lang).paymentsUnavailable };

  const session = await requestBoostCheckout(organization.id, parsed.data.sku);
  if ("url" in session) redirect(session.url);
  const { status, reason } = session.refusal;
  if (status === 401 || reason === "aal2_required") redirect(mfaPath(lang, back));
  const key = reason ? REASONS[reason] : undefined;
  return { message: key ? t.refusals[key] : t.failure };
}
