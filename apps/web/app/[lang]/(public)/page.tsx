import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ClosingCall } from "@/components/public/closing-call";
import { Hero } from "@/components/home/hero";
import { PartnerBand } from "@/components/home/partner-band";
import { PassportSection } from "@/components/home/passport-section";
import { StatisticsBlock } from "@/components/home/statistics-block";
import { BRAND_NAME } from "@/lib/brand";
import { getSearchSuggestions } from "@/lib/dal/hiring";
import { getPostJobHref } from "@/lib/dal/organizations";
import { releasedSwitches } from "@/lib/dal/release";
import { getCurrentUser, landingPath } from "@/lib/dal/session";
import { getCountries, getOccupations } from "@/lib/dal/reference";
import { getPlatformStatistics } from "@/lib/dal/statistics";
import { env } from "@/lib/env";
import { asLocale } from "@/lib/i18n/locale";
import { homeMessages } from "@/lib/i18n/messages/public/home";
import { signUpPath } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo/metadata";

// Lets search engines show the brand name and logo for the site (schema.org). No SearchAction: Google retired the
// sitelinks search box.
const siteJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: BRAND_NAME,
      url: env.NEXT_PUBLIC_SITE_URL,
      logo: `${env.NEXT_PUBLIC_SITE_URL}/brand/cp-monogram-512.png`,
    },
    { "@type": "WebSite", name: BRAND_NAME, url: env.NEXT_PUBLIC_SITE_URL },
  ],
});

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return staticPageMetadata("home", (await params).lang);
}

// The search for the person looking for work, the passport, the recruitment and staffing companies while release 2a is on
// (FR-L5), the live figures when they are credible, and the closing call. The home page is for visitors: someone signed in goes to their dashboard, or to onboarding
// until they have one.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = asLocale((await params).lang);
  const user = await getCurrentUser();
  if (user) redirect(await landingPath(lang, user.accountKind));
  const [tiles, postJobHref, suggestions, countries, occupations, released] = await Promise.all([
    getPlatformStatistics(lang),
    getPostJobHref(lang),
    getSearchSuggestions(),
    getCountries(lang),
    getOccupations(),
    releasedSwitches(),
  ]);
  // Vacancy titles come before the occupations, and an occupation is offered by its name without the ISCO code.
  const what = [
    ...suggestions.titles.toSorted((a, b) => a.localeCompare(b)).map((title) => ({ value: `title:${title}`, label: title })),
    ...occupations.map((occupation) => ({ value: `isco:${occupation.code}`, label: occupation.label, keywords: occupation.synonyms.join(" ") })),
  ];
  const t = homeMessages(lang).closing;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteJsonLd }} />
      <Hero
        lang={lang}
        what={what}
        countries={countries.map((country) => ({ value: country.code, label: country.name }))}
      />
      <PassportSection lang={lang} />
      {released.includes("release_partner_directories") ? <PartnerBand lang={lang} /> : null}
      {tiles.length > 0 ? <StatisticsBlock tiles={tiles} lang={lang} /> : null}
      <ClosingCall
        id="home-start-heading"
        title={t.title}
        primary={{ href: signUpPath(lang), label: t.join }}
        secondary={postJobHref ? { href: postJobHref, label: t.startHiring } : null}
      />
    </>
  );
}
