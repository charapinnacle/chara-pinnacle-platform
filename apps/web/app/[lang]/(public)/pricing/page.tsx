import type { Metadata } from "next";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Bullets, PlanCard } from "@/components/public/plan-card";
import { PricingTabs } from "@/components/public/pricing-tabs";
import type { OrganizationType } from "@/lib/billing/limits";
import { planCard, planLink, RECOMMENDED_PLAN_CODE, viewerNote, type PricingViewer, type PublicPlan } from "@/lib/billing/pricing";
import { getFreeVacancyAllowance, getPricingViewer, listPublicPlans } from "@/lib/dal/pricing";
import { releasedSwitches } from "@/lib/dal/release";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { pricingPageMessages } from "@/lib/i18n/messages/public/pricing-page";
import { rich } from "@/lib/i18n/rich";
import type { ReleaseSwitch } from "@/lib/release";
import { signUpPath } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  return staticPageMetadata("pricing", (await params).lang);
}

// The button is for a visitor: a person who is signed in has a profile or no use for one.
function WorkersCard({ lang, viewer }: { lang: string; viewer: PricingViewer }) {
  const t = pricingPageMessages(lang);
  return (
    <section aria-labelledby="pricing-workers" className="grid gap-4 lg:row-span-2 lg:grid-rows-subgrid">
      <h2 id="pricing-workers" className="text-h2 lg:self-end">
        {t.workers}
      </h2>
      <div className="flex flex-col justify-between gap-8 rounded-2xl bg-inverse p-card-xl text-inverse-muted shadow-card">
        <div className="grid gap-3">
          <p className="text-figure text-inverse-foreground">{t.alwaysFree}</p>
          <p className="leading-7">{t.workersNeverPay}</p>
          <Bullets items={t.workerFeatures} />
        </div>
        {viewer.kind === "visitor" ? (
          <LinkButton href={signUpPath(lang, "worker")} className="bg-brand-gradient text-inverse transition-opacity duration-150 hover:opacity-90">
            {t.createWorkerProfile}
          </LinkButton>
        ) : null}
      </div>
    </section>
  );
}

// The plans of one organisation type. A partner Enterprise plan states the price it starts from (DATA_MODEL.md section 8).
function PlanList({
  type,
  plans,
  viewer,
  lang,
  released,
}: {
  type: OrganizationType;
  plans: PublicPlan[];
  viewer: PricingViewer;
  lang: string;
  released: readonly ReleaseSwitch[];
}) {
  const t = pricingPageMessages(lang);
  const cards = plans.map((plan) => planCard(plan, type, released, asLocale(lang)));
  if (cards.length === 0) {
    return (
      <EmptyState title={t.unavailableTitle} description={t.unavailableText}>
        {viewer.kind === "visitor" ? (
          <LinkButton href={signUpPath(lang, type === "employer" ? "company" : type)}>
            {type === "employer" ? t.startHiring : t.createCompanyAccount}
          </LinkButton>
        ) : null}
        <TextLink standalone href={`/${lang}/contact`}>
          {t.contactUs}
        </TextLink>
      </EmptyState>
    );
  }
  return (
    <ul aria-label={t.types[type].list} className="grid animate-stagger gap-6 sm:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
      {cards.map((card) => (
        <PlanCard key={card.code} card={card} link={planLink(viewer, card, lang, type)} recommended={card.code === RECOMMENDED_PLAN_CODE} lang={lang} />
      ))}
    </ul>
  );
}

// The partner tabs are shown only while release 2a is on (FR-L5); until then the page is the employer page of Phase 1.
export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  const [plans, viewer, released, freeVacancies] = await Promise.all([
    listPublicPlans(),
    getPricingViewer(),
    releasedSwitches(),
    getFreeVacancyAllowance(),
  ]);
  const partners = released.includes("release_partner_directories");
  const [recruitmentPlans, staffingPlans] = partners
    ? await Promise.all([listPublicPlans("recruitment_company"), listPublicPlans("staffing_company")])
    : [[], []];
  const note = viewerNote(viewer, lang, partners);
  const t = pricingPageMessages(lang);
  const employerPlans = <PlanList type="employer" plans={plans} viewer={viewer} lang={lang} released={released} />;

  return (
    <PageContainer layout="page" className="grid gap-12 sm:gap-16">
      <PageHeader size="display" title={t.title} className="max-w-3xl animate-rise" />
      <div className="grid gap-10 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-4">
        <WorkersCard lang={lang} viewer={viewer} />
        <section aria-labelledby="pricing-employers" className="grid gap-4 lg:col-span-2 lg:row-span-2 lg:grid-rows-subgrid">
          <div className="grid gap-1 lg:self-end">
            <h2 id="pricing-employers" className="text-h2">
              {partners ? t.companies : t.types.employer.tab}
            </h2>
            {note ? (
              <p className="text-body text-muted-foreground">
                {note.text}
                {note.link ? (
                  <>
                    {" "}
                    <TextLink href={note.link.href}>{note.link.label}</TextLink>
                  </>
                ) : null}
              </p>
            ) : null}
          </div>
          {partners ? (
            <PricingTabs
              label={t.tabsLabel}
              initial={viewer.kind === "manager" || viewer.kind === "member" ? viewer.type : "employer"}
              tabs={[
                { key: "employer", label: t.types.employer.tab, panel: employerPlans },
                {
                  key: "recruitment_company",
                  label: t.types.recruitment_company.tab,
                  panel: <PlanList type="recruitment_company" plans={recruitmentPlans} viewer={viewer} lang={lang} released={released} />,
                },
                {
                  key: "staffing_company",
                  label: t.types.staffing_company.tab,
                  panel: <PlanList type="staffing_company" plans={staffingPlans} viewer={viewer} lang={lang} released={released} />,
                },
              ]}
            />
          ) : (
            employerPlans
          )}
        </section>
      </div>
      <div className="grid gap-3 border-t pt-8 text-body leading-7 text-muted-foreground lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
        <h2 className="text-h2 text-foreground">{t.goodToKnow}</h2>
        <div className="grid max-w-[65ch] gap-3">
          {freeVacancies ? <p>{t.freeVacancies(freeVacancies)}</p> : null}
          <p>{t.pricesExcludeVat}</p>
          <p>{t.paidPlanNotVerified}</p>
          {partners ? <p>{t.partnerPlans}</p> : null}
          <p>
            {rich(t.subscriptionTerms(navigationMessages(lang).documents.billingTerms), {
              link: (chunk) => <TextLink href={`/${lang}/legal/subscription-and-billing-terms`}>{chunk}</TextLink>,
            })}
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
