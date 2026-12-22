import type { Metadata } from "next";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { requestLang } from "@/lib/i18n/server";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";

export async function generateMetadata(): Promise<Metadata> {
  return { title: siteMessages(await requestLang()).pageNotFound };
}

export default async function NotFound() {
  const lang = await requestLang();
  const t = siteMessages(lang);
  return (
    <AuthCard title={t.pageNotFound}>
      <TextLink standalone="flush" href={`/${lang}`}>
        {t.backToHome}
      </TextLink>
    </AuthCard>
  );
}
