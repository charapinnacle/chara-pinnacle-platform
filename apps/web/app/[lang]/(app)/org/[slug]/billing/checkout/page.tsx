import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CheckoutForm } from "@/components/billing/checkout-form";
import { Card } from "@/components/layout/card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { organizationCrumb } from "@/lib/app/navigation";
import { checkoutDisclosures, perInterval, type SoldPlan } from "@/lib/billing/presentation";
import { daysLeft } from "@/lib/dashboard/plan-status";
import { getBillingState, getSubscription, listSoldPlans, paymentsAvailable, type BillingState } from "@/lib/dal/billing";
import { getLegalDocument } from "@/lib/dal/legal";
import { getCountries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";
import { toOptions } from "@/lib/reference-options";
import { billingPath } from "@/lib/routes";
import { planCodeSchema } from "@/lib/validation/billing";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/billing/checkout">): Promise<Metadata> {
  const { lang } = await params;
  return { title: billingPageMessages(lang).checkoutTitle, robots: { index: false } };
}

function identifierDefaults(state: BillingState) {
  const fromKind = (kinds: readonly string[]) =>
    state.identifier && state.identifier_kind && kinds.includes(state.identifier_kind) ? state.identifier : "";
  return {
    billingCountry: state.billing_country ?? "",
    vatId: state.vat_id ?? fromKind(["vat_number"]),
    registrationNumber: state.registration_number ?? fromKind(["registration_number", "other"]),
  };
}

export default async function CheckoutPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/billing/checkout">) {
  const [{ lang: rawLang, slug }, { plan: planParam }] = await Promise.all([params, searchParams]);
  const lang = asLocale(rawLang);
  const t = billingPageMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "admin", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer" && !(await isReleased("release_partner_directories"))) notFound();
  const code = planCodeSchema.safeParse(typeof planParam === "string" ? planParam : "");
  if (!code.success) notFound();
  // While payments are not set up the billing page says so, and there is nothing to confirm here.
  if (!(await paymentsAvailable())) redirect(billingPath(lang, slug));

  // Only the plans of the organisation's type: a plan of another type is not found here, as its checkout refuses it.
  const [plans, state, subscription, terms, countries] = await Promise.all([
    listSoldPlans(organization.type),
    getBillingState(organization.id),
    getSubscription(organization.id),
    getLegalDocument("subscription-and-billing-terms"),
    getCountries(lang),
  ]);
  const plan: SoldPlan | undefined = plans.find((candidate) => candidate.code === code.data);
  if (!plan || !terms) notFound();
  const freeMonth = subscription !== null && subscription.status !== "canceled" && subscription.freeMonth;
  if (subscription && subscription.status !== "canceled" && !freeMonth) redirect(billingPath(lang, slug));

  // During the free first month the trial of the provider is what is left of it, as billing_checkout_start decides.
  const freeMonthDays = freeMonth && subscription.trialEndsAt ? daysLeft(new Date(subscription.trialEndsAt), new Date()) : null;
  const trialDays = freeMonthDays ?? (state.trial_used ? 0 : plan.trialDays);
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.checkoutTitle}
        description={`${organization.displayName} · ${plan.name}, ${perInterval(plan, lang)}`}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: navigationMessages(lang).app.billing, href: billingPath(lang, slug) },
              { label: t.checkout },
            ]}
          />
        }
      />

      <Card as="section" aria-labelledby="terms-heading">
        <h2 id="terms-heading" className="text-h2">
          {t.beforeYouContinue}
        </h2>
        <dl className="grid gap-3">
          {checkoutDisclosures(plan, state.trial_used, freeMonthDays, lang).map((item) => (
            <div key={item.title} className="grid gap-0.5">
              <dt className="font-medium">{item.title}</dt>
              <dd className="text-body text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-small text-muted-foreground">
          {t.cardOnProvider}
        </p>
      </Card>

      <CheckoutForm
        slug={slug}
        planCode={plan.code}
        termsVersion={terms.version}
        termsTitle={terms.title}
        termsPublishedAt={terms.publishedAt}
        disclosedTrialDays={trialDays}
        countries={toOptions(countries)}
        defaults={identifierDefaults(state)}
      />
    </div>
  );
}
