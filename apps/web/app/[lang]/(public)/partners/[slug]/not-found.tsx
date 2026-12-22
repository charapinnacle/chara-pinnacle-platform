import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { PageContainer } from "@/components/layout/page-container";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { partnersProfileMessages } from "@/lib/i18n/messages/public/partners-profile";
import { requestLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: partnersProfileMessages(await requestLang()).notFound.title, robots: { index: false, follow: false } };
}

// The same page for a partner in review, declined, suspended or hidden, an employer's slug and a slug that does not
// exist, so it tells a visitor nothing about which of them it is (FR-K4 AC2).
export default async function PartnerNotFound() {
  const lang = await requestLang();
  return (
    <PageContainer layout="centered">
      <AuthCard title={partnersProfileMessages(lang).notFound.heading}>
        <TextLink standalone="flush" href={`/${lang}`}>
          {siteMessages(lang).goToHome}
        </TextLink>
      </AuthCard>
    </PageContainer>
  );
}
