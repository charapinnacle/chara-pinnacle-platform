import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { PageContainer } from "@/components/layout/page-container";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { requestLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: jobSearchMessages(await requestLang()).vacancy.notAvailable, robots: { index: false, follow: false } };
}

// The same page for a draft, a paused, closed or hidden vacancy and for an id that does not exist, so it tells a
// visitor nothing about which of them it is.
export default async function JobNotFound() {
  const lang = await requestLang();
  return (
    <PageContainer layout="centered">
      <AuthCard title={jobSearchMessages(lang).vacancy.noLongerAvailable}>
        <TextLink standalone="flush" href={`/${lang}/jobs`}>
          {navigationMessages(lang).links.findJobs}
        </TextLink>
      </AuthCard>
    </PageContainer>
  );
}
