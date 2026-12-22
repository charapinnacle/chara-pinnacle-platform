import { SlidersHorizontal } from "lucide-react";
import { OverrideFormView } from "@/components/admin/override-form";
import { RemoveOverrideDialog } from "@/components/admin/remove-override-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Section } from "@/components/layout/section";
import { listEditorPlans, listEnterpriseOrganizations, listLimitOverrides } from "@/lib/dal/plan-editor";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { limitText, organizationTypes } from "@/lib/validation/plan-editor";

// The limit overrides, active first, and the form for a new one (FR-R2 AC5, AC11). An expired override is marked and no
// longer applies; it stays listed until it is removed or replaced.
export async function OverrideList({ lang: page }: { lang: string }) {
  const lang = asLocale(page);
  const t = planPageMessages(lang);
  const [overrides, organizations, plans] = await Promise.all([listLimitOverrides(lang), listEnterpriseOrganizations(), listEditorPlans(lang)]);
  const limitKeys = Object.fromEntries(
    organizationTypes.map((type) => [type, plans.find((plan) => plan.orgType === type)?.limits.map(({ key, label }) => ({ key, label })) ?? []]),
  );
  const columns = t.overrideColumns;

  return (
    <div className="grid gap-page">
      <Section id="current" title={t.overrides}>
        {overrides.length === 0 ? (
          <EmptyState flat icon={SlidersHorizontal} title={t.noOverrides} description={t.noOverridesDescription} />
        ) : (
          <ResultsTable
            caption={t.overridesTitle}
            columns={[columns.organisation, columns.limit, columns.value, columns.planLimit, columns.expires, columns.reason, columns.actions]}
          >
            {overrides.map((row) => (
              <tr key={`${row.organizationId}-${row.limitKey}`}>
                <td className={`${cell} break-words`}>
                  <span className="block font-medium">{row.organizationName}</span>
                  <span dir="ltr" className="block text-small text-muted-foreground wrap-break-word">
                    {row.planCode}
                  </span>
                </td>
                <td className={cell}>{row.limitLabel}</td>
                <td className={`${cell} tabular-nums`}>{limitText(row.value, lang)}</td>
                <td className={`${cell} tabular-nums`}>{limitText(row.planLimit, lang)}</td>
                <td className={cell}>
                  {row.expiresAt ? <time dateTime={row.expiresAt}>{formatShortDate(row.expiresAt, lang)}</time> : t.noExpiry}
                  {row.expired ? (
                    <StatusBadge status="neutral" className="mt-1 block w-fit">
                      {t.expired}
                    </StatusBadge>
                  ) : null}
                </td>
                <td className={`${cell} break-words`}>{row.reason ?? <span className="text-muted-foreground">{t.noneRecorded}</span>}</td>
                <td className={cell}>
                  <RemoveOverrideDialog
                    organizationId={row.organizationId}
                    organizationName={row.organizationName}
                    limitKey={row.limitKey}
                    limitLabel={row.limitLabel}
                  />
                </td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </Section>
      <Section id="new" title={t.setOverride} description={t.setOverrideDescription}>
        {organizations.length === 0 ? (
          <EmptyState flat title={t.noEnterprise} />
        ) : (
          <OverrideFormView
            organizations={organizations.map((organization) => ({
              id: organization.id,
              label: `${organization.displayName} (${organization.planCode})`,
              orgType: organization.orgType,
              planLimits: Object.fromEntries(
                (plans.find((plan) => plan.code === organization.planCode)?.limits ?? []).map(({ key, value }) => [key, value]),
              ),
            }))}
            limitKeys={limitKeys}
          />
        )}
      </Section>
    </div>
  );
}
