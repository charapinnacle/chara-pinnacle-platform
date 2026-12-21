import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalEntityForm } from "@/components/billing/legal-entity-form";
import { PastDueAlert } from "@/components/billing/past-due-alert";
import { PaymentsUnavailableNotice } from "@/components/billing/payments-unavailable-notice";
import { PlanActions } from "@/components/billing/plan-actions";
import { PlanChoices } from "@/components/billing/plan-choices";
import { PlanSummary } from "@/components/billing/plan-summary";
import { UsageSection } from "@/components/billing/usage-section";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { organizationCrumb } from "@/lib/app/navigation";
import { planChanges, type SubscriptionStatus } from "@/lib/billing/presentation";
import { getBillingState, getSubscription, getUsage, listSoldPlans, paymentsAvailable } from "@/lib/dal/billing";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";
import { rich } from "@/lib/i18n/rich";
import { organizationProfilePath } from "@/lib/routes";
import { identifierKindLabelIn } from "@/lib/validation/organization";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/billing">): Promise<Metadata> {
  const { lang } = await params;
  return { title: navigationMessages(lang).app.billing, robots: { index: false } };
}

// The statuses whose plan limits apply: the database gives any other status (a paused one) the limits of the free plan.
const ENTITLED_STATUSES: readonly SubscriptionStatus[] = ["trialing", "active", "past_due"];

// A recruitment or staffing company has the page while release 2a is on (FR-R1): the plans of its own type, which are the
// only ones its checkout sells.
export default async function BillingPage({ params }: PageProps<"/[lang]/org/[slug]/billing">) {
  const { lang: rawLang, slug } = await params;
  const lang = asLocale(rawLang);
  const t = billingPageMessages(lang);
  const title = navigationMessages(lang).app.billing;
  const { organization } = await requireOrgRole(lang, slug, "admin", { hideFromOutsiders: true, partner: "either" });
  const partner = organization.type !== "employer";
  if (partner && !(await isReleased("release_partner_directories"))) notFound();
  const [subscription, state, plans, payable] = await Promise.all([
    getSubscription(organization.id),
    getBillingState(organization.id),
    listSoldPlans(organization.type),
    paymentsAvailable(),
  ]);
  const live = subscription !== null && subscription.status !== "canceled";
  // The free first month has no payment behind it, so the plans stay on offer during it.
  const freeMonthEnds = live && subscription.freeMonth ? subscription.trialEndsAt : null;
  // A free month that has run out goes on until the daily job ends it; a plan chosen then is paid at once.
  const freeMonthOver = freeMonthEnds !== null && new Date(freeMonthEnds) <= new Date();
  const entitled = subscription !== null && ENTITLED_STATUSES.includes(subscription.status);
  const isOwner = organization.role === "owner";
  const plan = subscription ? plans.find((candidate) => candidate.code === subscription.planCode) : undefined;
  const requirements = !partner && (await isReleased("release_job_orders"));
  const usage = entitled ? await getUsage(organization.id, organization.type, requirements ? ["active_requirements"] : []) : [];
  const changes = entitled && state.has_customer ? planChanges(subscription.planCode, plans, lang) : [];
  const canUpgrade = changes.some((change) => change.kind === "upgrade");
  const kind = (state.identifier_kind ? identifierKindLabelIn(state.identifier_kind, lang) : undefined) ?? t.identifier.fallbackKind;
  const identifier = (text: string) => rich(text, { id: (chunk) => <span dir="ltr">{chunk}</span> });

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={title}
        description={organization.displayName}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: title }]} />}
      />

      {payable ? null : (
        <PaymentsUnavailableNotice
          lang={lang}
          what={live ? t.changingPlanSoon : t.subscribingSoon}
        />
      )}

      {subscription?.status === "past_due" && subscription.pastDueSince ? (
        <PastDueAlert slug={slug} pastDueSince={new Date(subscription.pastDueSince)} now={new Date()} lang={lang} />
      ) : null}

      <div className="grid items-start gap-page lg:grid-cols-2">
        <PlanSummary subscription={subscription} plan={plan} partner={partner} lang={lang} />
        {entitled ? <UsageSection usage={usage} upgradeHref={canUpgrade ? "#plan-actions" : null} lang={lang} /> : null}
      </div>

      {state.has_customer ? <PlanActions slug={slug} changes={changes} live={live} lang={lang} /> : null}

      {live && !freeMonthEnds ? null : (
        <PlanChoices
          plans={plans}
          checkoutHref={payable ? (code) => `/${lang}/org/${slug}/billing/checkout?plan=${code}` : null}
          offerTrial={subscription === null && !state.trial_used}
          freeMonthEnds={freeMonthEnds}
          freeMonthOver={freeMonthOver}
          lang={lang}
        />
      )}

      {isOwner ? (
        <section aria-labelledby="identifier-heading" className="grid gap-3">
          <h2 id="identifier-heading" className="text-h2">
            {t.identifier.heading}
          </h2>
          {state.identifier_locked || partner ? (
            <p className="text-body text-muted-foreground">
              {state.identifier ? <>{identifier(t.identifier.recorded(kind, state.identifier))} </> : null}
              {partner ? t.identifier.decides : t.identifier.locked}
              {partner && !state.identifier_locked ? (
                <>
                  {" "}
                  {rich(t.identifier.correctOnProfile, {
                    link: (chunk) => <TextLink href={organizationProfilePath(lang, slug)}>{chunk}</TextLink>,
                  })}
                </>
              ) : null}
            </p>
          ) : (
            <>
              <p className="text-body text-muted-foreground">
                {state.identifier ? <>{identifier(t.identifier.recordedEditable(kind, state.identifier))} </> : null}
                {t.identifier.explain}
              </p>
              <LegalEntityForm
                slug={slug}
                defaults={{ identifier: state.identifier ?? "", identifierKind: state.identifier_kind ?? "" }}
              />
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}
