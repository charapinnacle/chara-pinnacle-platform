"use client";

import { usePathname } from "next/navigation";
import { LoadError } from "@/components/feedback/load-error";
import { PageContainer } from "@/components/layout/page-container";
import { SiteShell } from "@/components/layout/site-shell";
import { SkipLink } from "@/components/layout/skip-link";
import { BRAND_NAME } from "@/lib/brand";
import { geist, notoArabic } from "@/lib/fonts";
import { pageTranslate, pathLocale, textDirection } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { LangProvider } from "@/lib/i18n/use-lang";
import "./globals.css";

// Replaces the root layout when it or a page that has no boundary of its own fails, so it brings its own document.
export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = pathLocale(usePathname() ?? "");
  const t = siteMessages(lang);
  return (
    <html lang={lang} dir={textDirection(lang)} translate={pageTranslate(lang)} className={`${geist.variable} ${notoArabic.variable}`}>
      <body>
        <title>{`${t.somethingWentWrong} — ${BRAND_NAME}`}</title>
        <LangProvider lang={lang} released={false}>
          <SkipLink lang={lang} />
          <SiteShell homeHref={`/${lang}`}>
            <PageContainer layout="centered" className="max-w-3xl">
              <LoadError title={t.somethingWentWrong} retry={retry} homeHref={`/${lang}`} />
            </PageContainer>
          </SiteShell>
        </LangProvider>
      </body>
    </html>
  );
}
