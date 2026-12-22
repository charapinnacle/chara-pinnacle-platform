import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { PageContainer } from "@/components/layout/page-container";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { companyMessages } from "@/lib/i18n/messages/public/companies";
import { requestLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: companyMessages(await requestLang()).page.notAvailableTitle, robots: { index: false, follow: false } };
}

// The same page for a company page that is off, a suspended employer and a slug that does not exist, so it tells a
// visitor nothing about which of them it is (FR-K5 AC1, AC6).
export default async function CompanyNotFound() {
  const lang = await requestLang();
  return (
    <PageContainer layout="centered">
      <AuthCard title={companyMessages(lang).page.notAvailable}>
        <TextLink standalone="flush" href={`/${lang}`}>
          {siteMessages(lang).goToHome}
        </TextLink>
      </AuthCard>
    </PageContainer>
  );
}
