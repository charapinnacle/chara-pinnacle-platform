import { PortalButton } from "@/components/billing/portal-button";
import type { PlanChange } from "@/lib/billing/presentation";
import type { Locale } from "@/lib/i18n/locale";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";

type PlanActionsProps = { slug: string; changes: PlanChange[]; live: boolean; lang: Locale };

// Every control opens the Customer Portal of the organisation, which hosts the plan switch, the tax details and the
// invoices; CHARA never sees or stores card details. A lapsed organisation keeps only its invoices.
export function PlanActions({ slug, changes, live, lang }: PlanActionsProps) {
  const t = billingPageMessages(lang).actions;
  return (
    <section id="plan-actions" aria-labelledby="actions-heading" className="grid gap-3">
      <h2 id="actions-heading" className="text-h2">
        {t.heading}
      </h2>
      <p className="text-body text-muted-foreground">
        {t.provider}
      </p>
      <div className="flex flex-wrap gap-3">
        {live ? (
          <>
            {changes.map((change) => (
              <PortalButton key={change.plan.code} slug={slug} label={change.label} variant="primary" />
            ))}
            <PortalButton slug={slug} label={billingFormsMessages(lang).manageBilling} variant="secondary" />
            <PortalButton slug={slug} label={t.changeTaxDetails} variant="secondary" />
          </>
        ) : null}
        <PortalButton slug={slug} label={t.viewInvoices} variant="secondary" />
      </div>
    </section>
  );
}
