import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Toaster } from "@/components/feedback/toaster";
import { SkipLink } from "@/components/layout/skip-link";
import { BRAND_NAME } from "@/lib/brand";
import { releasedSwitches } from "@/lib/dal/release";
import { env } from "@/lib/env";
import { geist, notoArabic } from "@/lib/fonts";
import { asLocale, defaultLocale, localizedPath, locales, pageTranslate, textDirection } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { LangProvider } from "@/lib/i18n/use-lang";
import { absoluteUrl } from "@/lib/seo/metadata";
import { staticPages } from "@/lib/seo/pages";
import "../globals.css";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const site = siteMessages(lang);
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    // A page names only itself ("Settings"); the template adds the product name. Pages with search metadata set an
    // absolute title (lib/seo/metadata.ts).
    title: { default: staticPages(lang).home.title, template: `%s — ${BRAND_NAME}` },
    description: site.description,
    // This openGraph replaces the one inherited from app/opengraph-image.tsx whole, so the image is named again.
    openGraph: { siteName: BRAND_NAME, images: "/opengraph-image", locale: lang },
  };
}

// Any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  // Every response needs its own CSP nonce, so no page is prerendered (ADR-0004).
  await connection();
  const lang = asLocale((await params).lang);
  const pathname = (await headers()).get("x-pathname") ?? `/${lang}`;
  const languagesReleased = (await releasedSwitches()).includes("release_languages");
  // Until release_languages is on, only English is served: another language sends the same page in English.
  if (lang !== defaultLocale && !languagesReleased) redirect(localizedPath(pathname, defaultLocale));
  // The same page in every language, for search engines; React puts these links in the head. The query string is left
  // out, as in the canonical address.
  const path = pathname.split("?")[0];
  return (
    <html lang={lang} dir={textDirection(lang)} translate={pageTranslate(lang)} className={`${geist.variable} ${notoArabic.variable}`}>
      <body>
        {pageTranslate(lang) === "no" ? <meta name="google" content="notranslate" /> : null}
        {languagesReleased
          ? [...locales, "x-default" as const].map((hrefLang) => (
              <link
                key={hrefLang}
                rel="alternate"
                hrefLang={hrefLang}
                // The default is the address without a language, which opens in the visitor's (proxy.ts).
                href={absoluteUrl(hrefLang === "x-default" ? path.slice(lang.length + 1) || "/" : localizedPath(path, hrefLang))}
              />
            ))
          : null}
        <LangProvider lang={lang} released={languagesReleased}>
          <SkipLink lang={lang} />
          {children}
          <Toaster />
        </LangProvider>
      </body>
    </html>
  );
}
