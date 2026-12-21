import type { Metadata } from "next";
import { redirect, unstable_rethrow } from "next/navigation";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { PageContainer } from "@/components/layout/page-container";
import { Band } from "@/components/public/band";
import { ClosingCall } from "@/components/public/closing-call";
import { FactList } from "@/components/public/fact-list";
import { NumberedSteps } from "@/components/public/numbered-steps";
import { SectionHeading } from "@/components/public/section-heading";
import { planCard, trialTerms, type PublicPlan } from "@/lib/billing/pricing";
import { getPostJobHref } from "@/lib/dal/organizations";
import { listPublicPlans } from "@/lib/dal/pricing";
import { releasedSwitches, type ReleaseSwitch } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { employersPageMessages } from "@/lib/i18n/messages/public/employers-page";
import { partnerNetworkMessages } from "@/lib/i18n/messages/public/partner-network";
import { RECRUITMENT_DIRECTORY_PATH, SHOW_PRICING, STAFFING_DIRECTORY_PATH } from "@/lib/public/navigation";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/employers">): Promise<Metadata> {
  return staticPageMetadata("employers", (await params).lang);
}

// The lowest price an employer can start with, read from the plan records like the pricing page (FR-H2): a plan whose price
// is on request is not a starting price. A failed read leaves the teaser to the link, so the page is still served; what
// Next.js throws to stop a render (a dynamic read during the build) is passed on.
async function startingPlan(): Promise<PublicPlan | null> {
  try {
    const plans = await listPublicPlans();
    return plans.filter((plan) => !plan.contactSales).sort((a, b) => a.priceMinor - b.priceMinor)[0] ?? null;
  } catch (error) {
    unstable_rethrow(error);
    console.error("The plans of the For employers page could not be loaded", error);
    return null;
  }
}

function PricingTeaser({ lang, plan, released }: { lang: string; plan: PublicPlan | null; released: readonly ReleaseSwitch[] }) {
  const t = employersPageMessages(lang);
  const locale = asLocale(lang);
  const card = plan ? planCard(plan, "employer", released, locale) : null;
  const trial =
    plan && plan.trialDays > 0
      ? [t.freeTrial(plan.trialDays), `${trialTerms(plan.name, released, locale)} ${billingFormsMessages(locale).oneTrialRule}`]
      : [];
  return (
    <Band id="pricing" aria-labelledby="employers-pricing-heading" className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
      <div className="grid gap-4">
        <h2 id="employers-pricing-heading" className="text-eyebrow text-brand-ink uppercase">
          {t.pricing}
        </h2>
        {card?.price ? (
          <>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-section tabular-nums">{card.price}</span>
              <span className="text-body text-muted-foreground">{t.perExcludingVat(card.per)}</span>
            </p>
            <p className="max-w-[60ch] text-body text-pretty text-muted-foreground">
              {[t.planName(card.name), ...trial, t.higherPlans].join(" ")}
            </p>
          </>
        ) : (
          <p className="text-body text-muted-foreground">{t.plansOnPricingPage}</p>
        )}
      </div>
      <LinkButton href={`/${lang}/pricing`} prefetch={false} variant="secondary" className="min-h-12 px-6">
        {t.seeAllPlans}
      </LinkButton>
    </Band>
  );
}

// Finding partners, while release 2a is on (FR-L5): a link to each directory.
function PartnersSection({ lang }: { lang: string }) {
  const copy = partnerNetworkMessages(lang);
  const { links } = navigationMessages(lang);
  return (
    <Band aria-labelledby="employers-partners-heading" className="grid gap-8 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <SectionHeading id="employers-partners-heading" eyebrow={copy.eyebrow} title={copy.employersHeading} />
      </div>
      <div className="grid content-start justify-items-start gap-6 lg:col-span-6 lg:col-start-7">
        <p className="max-w-[60ch] text-body text-pretty text-muted-foreground">{copy.employersText}</p>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={`/${lang}/${RECRUITMENT_DIRECTORY_PATH}`} prefetch={false}>
            {links.recruitmentPartners}
          </LinkButton>
          <LinkButton href={`/${lang}/${STAFFING_DIRECTORY_PATH}`} prefetch={false} variant="secondary">
            {links.staffingPartners}
          </LinkButton>
        </div>
      </div>
    </Band>
  );
}

// The employer's own page, as Indeed's is (OPEN_QUESTIONS.md D90): one promise and Post a job, the three steps, what the
// product enforces, the partner directories while release 2a is on, the starting price from the plan records, and a last
// call. Post a job leads where the header's does.
export default async function EmployersPage({ params }: PageProps<"/[lang]/employers">) {
  const { lang } = await params;
  // A worker's account cannot hire, so the employer's page is not theirs (the header offers it only to the others).
  if ((await getCurrentUser())?.accountKind === "worker") redirect(`/${lang}`);
  const [postJobHref, plan, released] = await Promise.all([getPostJobHref(lang), startingPlan(), releasedSwitches()]);
  const t = employersPageMessages(lang);
  const { postAJob } = navigationMessages(lang);
  return (
    <>
      <section aria-labelledby="employers-heading">
        <PageContainer className="grid justify-items-start gap-6 pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-24">
          <p className="text-eyebrow text-brand-ink uppercase">{t.eyebrow}</p>
          <h1 id="employers-heading" className="max-w-[14ch] text-hero text-balance">
            {t.heading}
          </h1>
          <p className="max-w-[44ch] text-lead text-pretty text-muted-foreground">
            {t.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            {postJobHref ? (
              <LinkButton href={postJobHref} prefetch={false} className="min-h-12 px-6">
                {postAJob}
              </LinkButton>
            ) : null}
            {SHOW_PRICING ? (
              <TextLink href="#pricing" standalone>
                {t.seePricing}
              </TextLink>
            ) : null}
          </div>
        </PageContainer>
      </section>
      <Band aria-labelledby="employers-steps-heading" className="grid gap-12 sm:gap-16 lg:gap-20">
        <SectionHeading id="employers-steps-heading" eyebrow={t.stepsEyebrow} title={t.stepsTitle} />
        <NumberedSteps steps={t.steps} />
      </Band>
      <Band aria-labelledby="employers-facts-heading" className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading id="employers-facts-heading" eyebrow={t.factsEyebrow} title={t.factsTitle} />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <FactList label={t.factsLabel} facts={t.facts} />
        </div>
      </Band>
      {released.includes("release_partner_directories") ? <PartnersSection lang={lang} /> : null}
      {SHOW_PRICING ? <PricingTeaser lang={lang} plan={plan} released={released} /> : null}
      <ClosingCall id="employers-start-heading" title={t.readyToHire} primary={postJobHref ? { href: postJobHref, label: postAJob } : null} />
    </>
  );
}
