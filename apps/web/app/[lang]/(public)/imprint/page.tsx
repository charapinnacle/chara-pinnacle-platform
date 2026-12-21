import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { SettingDetails } from "@/components/public/setting-details";
import { getPublicSettings } from "@/lib/dal/settings";
import { asLocale } from "@/lib/i18n/locale";
import { infoPagesMessages } from "@/lib/i18n/messages/public/info-pages";
import { IMPRINT_FIELDS, settingRows } from "@/lib/public/setting-rows";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/imprint">): Promise<Metadata> {
  return staticPageMetadata("imprint", (await params).lang);
}

export default async function ImprintPage({ params }: PageProps<"/[lang]/imprint">) {
  const [{ lang: segment }, settings] = await Promise.all([params, getPublicSettings()]);
  const lang = asLocale(segment);
  const t = infoPagesMessages(lang).imprint;
  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.legalEntity}>
        <SettingDetails rows={settingRows(settings, IMPRINT_FIELDS, lang)} lang={lang} />
      </ContentSection>
    </ContentPage>
  );
}
