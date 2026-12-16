import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { SettingDetails } from "@/components/public/setting-details";
import { getPublicSettings } from "@/lib/dal/settings";
import { CONTACT_FIELDS, settingRows } from "@/lib/public/setting-rows";
import { complaintPath } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return staticPageMetadata("contact", (await params).lang);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const [{ lang }, settings] = await Promise.all([params, getPublicSettings()]);
  return (
    <ContentPage title="Contact" lead="Write to us, or to the contacts for questions about your data.">
      <ContentSection heading="Contact details">
        <SettingDetails rows={settingRows(settings, CONTACT_FIELDS)} />
      </ContentSection>
      <ContentSection heading="Complaints">
        <p>
          To complain about a vacancy, an account, a payment or a decision, <TextLink href={complaintPath(lang)}>make a complaint</TextLink>{" "}
          from your account and attach your evidence. Without an account, write to the address above.
        </p>
        <p>
          How we handle complaints is set out in the{" "}
          <TextLink href={`/${lang}/legal/complaints-and-dispute-process`}>Complaints and Dispute Process</TextLink>.
        </p>
      </ContentSection>
    </ContentPage>
  );
}
