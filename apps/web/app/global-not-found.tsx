import type { Metadata } from "next";
import { connection } from "next/server";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { PageContainer } from "@/components/layout/page-container";
import { SiteShell } from "@/components/layout/site-shell";
import { SkipLink } from "@/components/layout/skip-link";
import { BRAND_NAME } from "@/lib/brand";
import { geist, notoArabic } from "@/lib/fonts";
import { releasedSwitches } from "@/lib/dal/release";
import { defaultLocale, pageTranslate, textDirection, type Locale } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { requestLang } from "@/lib/i18n/server";
import "./globals.css";

// The language the path names, or English while release_languages is off, as every other page.
async function pageLang(): Promise<Locale> {
  const lang = await requestLang();
  return lang === defaultLocale || (await releasedSwitches()).includes("release_languages") ? lang : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: `${siteMessages(await pageLang()).pageNotFound} — ${BRAND_NAME}` };
}

// A path of no route, under a language or not; its first segment says the language when it names one.
export default async function GlobalNotFound() {
  await connection();
  const lang = await pageLang();
  const t = siteMessages(lang);
  return (
    <html lang={lang} dir={textDirection(lang)} translate={pageTranslate(lang)} className={`${geist.variable} ${notoArabic.variable}`}>
      <body>
        <SkipLink lang={lang} />
        <SiteShell homeHref={`/${lang}`}>
          <PageContainer layout="centered">
            <AuthCard title={t.pageNotFound}>
              <TextLink standalone="flush" href={`/${lang}`}>
                {t.backToHome}
              </TextLink>
            </AuthCard>
          </PageContainer>
        </SiteShell>
      </body>
    </html>
  );
}
