import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { PartnerDirectories } from "@/components/home/partner-band";
import { StepList } from "@/components/public/step-list";
import { releasedSwitches } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { howItWorksMessages } from "@/lib/i18n/messages/public/how-it-works";
import { partnerNetworkMessages } from "@/lib/i18n/messages/public/partner-network";
import { rich } from "@/lib/i18n/rich";
import { JOB_ORDERS_PATH } from "@/lib/public/navigation";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/how-it-works">): Promise<Metadata> {
  return staticPageMetadata("howItWorks", (await params).lang);
}

// While release 2a is on the page explains the partner network too (FR-L5), to everyone but a signed-in worker, whose side
// of the site has no partner page; job orders are named without a link until their release is on, then linked (AC9).
export default async function HowItWorksPage({ params }: PageProps<"/[lang]/how-it-works">) {
  const [{ lang }, released, user] = await Promise.all([params, releasedSwitches(), getCurrentUser()]);
  const partners = released.includes("release_partner_directories") && user?.accountKind !== "worker";
  const t = howItWorksMessages(lang);
  const copy = partnerNetworkMessages(lang);
  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.forWorkers}>
        <StepList steps={t.workerSteps} />
      </ContentSection>
      <ContentSection heading={t.forEmployers}>
        <StepList steps={t.employerSteps} />
      </ContentSection>
      {partners ? (
        <ContentSection heading={copy.heading}>
          <StepList steps={copy.steps} />
          <p>
            <PartnerDirectories lang={lang} />
          </p>
          {released.includes("release_job_orders") ? (
            <p>{rich(copy.jobOrders, { link: (chunk) => <TextLink href={`/${lang}/${JOB_ORDERS_PATH}`}>{chunk}</TextLink> })}</p>
          ) : (
            <p className="text-muted-foreground">{copy.laterPhase}</p>
          )}
        </ContentSection>
      ) : null}
    </ContentPage>
  );
}
