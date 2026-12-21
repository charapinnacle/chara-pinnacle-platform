import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { infoPagesMessages } from "@/lib/i18n/messages/public/info-pages";
import { rich } from "@/lib/i18n/rich";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  return staticPageMetadata("about", (await params).lang);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const t = infoPagesMessages(lang).about;
  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.whoConnectsHeading}>
        <p>{t.whoConnects}</p>
      </ContentSection>
      <ContentSection heading={t.howWeWorkHeading}>
        <p>{t.howWeWork}</p>
      </ContentSection>
      <ContentSection heading={t.whoIsBehindHeading}>
        <p>
          {rich(t.whoIsBehind, {
            imprint: (chunk) => <TextLink href={`/${lang}/imprint`}>{chunk}</TextLink>,
            contact: (chunk) => <TextLink href={`/${lang}/contact`}>{chunk}</TextLink>,
          })}
        </p>
      </ContentSection>
    </ContentPage>
  );
}
