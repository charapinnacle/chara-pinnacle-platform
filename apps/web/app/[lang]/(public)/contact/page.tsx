import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { SettingDetails } from "@/components/public/setting-details";
import { getPublicSettings } from "@/lib/dal/settings";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { infoPagesMessages } from "@/lib/i18n/messages/public/info-pages";
import { rich } from "@/lib/i18n/rich";
import { CONTACT_FIELDS, settingRows } from "@/lib/public/setting-rows";
import { complaintPath } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return staticPageMetadata("contact", (await params).lang);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const [{ lang: segment }, settings] = await Promise.all([params, getPublicSettings()]);
  const lang = asLocale(segment);
  const t = infoPagesMessages(lang).contact;
  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.detailsHeading}>
        <SettingDetails rows={settingRows(settings, CONTACT_FIELDS, lang)} lang={lang} />
      </ContentSection>
      <ContentSection heading={t.complaintsHeading}>
        <p>{rich(t.complain, { link: (chunk) => <TextLink href={complaintPath(lang)}>{chunk}</TextLink> })}</p>
        <p>
          {rich(t.process(navigationMessages(lang).documents.complaintsAndDisputeProcess), {
            link: (chunk) => <TextLink href={`/${lang}/legal/complaints-and-dispute-process`}>{chunk}</TextLink>,
          })}
        </p>
      </ContentSection>
    </ContentPage>
  );
}
