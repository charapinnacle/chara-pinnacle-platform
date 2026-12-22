import { Layers } from "lucide-react";
import { PlanEditDialog } from "@/components/admin/plan-edit-dialog";
import { PlanPriceDialog } from "@/components/admin/plan-price-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { Section } from "@/components/layout/section";
import { formatPrice } from "@/lib/billing/presentation";
import { listEditorPlans } from "@/lib/dal/plan-editor";
import { formatCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { rich } from "@/lib/i18n/rich";
import { adminPath } from "@/lib/routes";
import { limitText, organizationTypes } from "@/lib/validation/plan-editor";

// The plans of each organisation type with every limit and feature (FR-R2 AC1); null limits read Unlimited. A paid plan's
// price is changed at the payment provider (AC8); free plans stay free.
export async function PlanList({ lang: page }: { lang: string }) {
  const lang = asLocale(page);
  const t = planPageMessages(lang);
  const words = planMessages(lang);
  const plans = await listEditorPlans(lang);
  if (plans.length === 0) return <EmptyState icon={Layers} title={t.noPlans} description={t.noPlansDescription} />;
  const columns = t.planColumns;

  return (
    <div className="grid gap-page">
      {organizationTypes.map((type) => {
        const rows = plans.filter((plan) => plan.orgType === type);
        return (
          <Section key={type} id={type} title={t.sections[type]}>
            {rows.length === 0 ? (
              <EmptyState flat title={t.noPlansFor[type]} />
            ) : (
              <ResultsTable
                caption={t.plansFor[type]}
                columns={[
                  columns.plan,
                  columns.price,
                  columns.visibility,
                  columns.trialDays,
                  columns.contactSales,
                  columns.limits,
                  columns.features,
                  columns.actions,
                ]}
              >
                {rows.map((plan) => (
                  <tr key={plan.code}>
                    <td className={`${cell} break-words`}>
                      <span className="block font-medium">{plan.name}</span>
                      <span dir="ltr" className="block text-small text-muted-foreground wrap-break-word">
                        {plan.code}
                      </span>
                    </td>
                    <td className={`${cell} whitespace-nowrap`}>{formatPrice(plan.priceMinor, plan.currency, lang)}</td>
                    <td className={cell}>{plan.isPublic ? words.public : words.notPublic}</td>
                    <td className={cell}>{formatCount(plan.trialDays, lang)}</td>
                    <td className={cell}>{plan.contactSales ? words.yes : words.no}</td>
                    <td className={cell}>
                      <ul className="grid gap-0.5 text-small">
                        {plan.limits.map((limit) => (
                          <li key={limit.key}>
                            {limit.label}: <span className="font-medium tabular-nums">{limitText(limit.value, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className={cell}>
                      <ul className="grid gap-0.5 text-small">
                        {plan.features.map((feature) => (
                          <li key={feature.key}>
                            {feature.label}: {feature.enabled ? words.on : words.off}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className={cell}>
                      <div className="grid justify-items-start gap-2">
                        <PlanEditDialog plan={plan} />
                        {plan.priceMinor > 0 ? <PlanPriceDialog plan={plan} /> : null}
                        <TextLink href={adminPath(lang, `plans/${plan.code}`)}>
                          {rich(t.history(plan.name, plan.code), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
                        </TextLink>
                      </div>
                    </td>
                  </tr>
                ))}
              </ResultsTable>
            )}
          </Section>
        );
      })}
    </div>
  );
}
