import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PartnerCards, PartnerDirectories } from "@/components/home/partner-band";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { StepList } from "@/components/public/step-list";
import { isReleased } from "@/lib/dal/release";
import { partnerNetworkMessages } from "@/lib/i18n/messages/public/partner-network";
import { forPartnersPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/for-partners">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_partner_directories")) ? forPartnersPageMetadata(lang) : {};
}

// The door of the header for recruitment and staffing companies (FR-L5): how a company gets listed, the sign-up as either
// type and the directories employers search. It exists only while release 2a is on.
export default async function ForPartnersPage({ params }: PageProps<"/[lang]/for-partners">) {
  const { lang } = await params;
  if (!(await isReleased("release_partner_directories"))) notFound();
  const copy = partnerNetworkMessages(lang);
  return (
    <ContentPage title={copy.heading} lead={copy.forPartnersLead}>
      <ContentSection heading={copy.howItWorks}>
        <StepList steps={copy.steps} />
        <p>
          <PartnerDirectories lang={lang} />
        </p>
      </ContentSection>
      <section aria-labelledby="for-partners-start-heading" className="grid gap-6 border-t pt-8">
        <h2 id="for-partners-start-heading" className="text-h2">
          {copy.getStarted}
        </h2>
        <PartnerCards lang={lang} />
      </section>
    </ContentPage>
  );
}
