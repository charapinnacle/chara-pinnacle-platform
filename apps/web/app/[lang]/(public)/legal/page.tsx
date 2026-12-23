import type { Metadata } from "next";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { listCurrentLegalDocuments } from "@/lib/dal/legal";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { legalMessages } from "@/lib/i18n/messages/public/legal";
import { rich } from "@/lib/i18n/rich";
import {
  BILLING_TERMS_PATH,
  legalGroups,
  legalSlugs,
  partnerLegalGroups,
  partnerLegalSlugs,
  RANKING_PATH,
  rankingGroup,
} from "@/lib/public/navigation";
import { legalIndexMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  return legalIndexMetadata((await params).lang);
}

// Every legal document is two clicks from every page: the footer links here, and this page links to each document.
// A document without a published version has no row, as its page would be a 404; the Imprint has no version. The
// partner documents and the ranking page are listed only while release 2a is on, as their pages exist only then; the
// ranking page is no document and has no version. The documents are in English only: the links name them in the page's
// language, and in any other language the page says that the English text is the one that binds.
export default async function LegalIndexPage({ params }: PageProps<"/[lang]/legal">) {
  const [{ lang }, current, released, user] = await Promise.all([
    params,
    listCurrentLegalDocuments([...legalSlugs, ...partnerLegalSlugs]),
    isReleased("release_partner_directories"),
    getCurrentUser(),
  ]);
  const groups = released ? [...legalGroups(lang), ...partnerLegalGroups(lang), rankingGroup(lang)] : legalGroups(lang);
  const hideBilling = user !== null && user.accountKind !== "company";
  const t = legalMessages(lang);
  return (
    <ContentPage title={navigationMessages(lang).links.allLegalDocuments} lead={t.indexLead}>
      {lang === "en" ? null : (
        <Notice role="note" tone="info">
          {t.indexEnglishOnly}
        </Notice>
      )}
      {groups.map(({ title, links }) => (
        <ContentSection key={title} heading={title}>
          <ul className="grid gap-4">
            {links.flatMap(({ path, label }) => {
              if (hideBilling && path === BILLING_TERMS_PATH) return [];
              const slug = path.startsWith("legal/") && path !== RANKING_PATH ? path.slice("legal/".length) : null;
              const version = slug ? current.get(slug) : null;
              if (slug && !version) return [];
              return [
                <li key={path} className="grid gap-0.5">
                  <TextLink href={`/${lang}/${path}`}>{label}</TextLink>
                  {version ? (
                    <p className="text-small text-muted-foreground">
                      {t.versionPublished(version.version, formatDate(version.publishedAt, asLocale(lang)))}
                    </p>
                  ) : null}
                </li>,
              ];
            })}
          </ul>
        </ContentSection>
      ))}
      {/* GeoNames licenses the city names of the City suggestions under CC BY 4.0, which asks for this credit. */}
      <p className="text-caption text-muted-foreground">
        {rich(t.cityNamesCredit, { link: (chunk) => <TextLink href="https://www.geonames.org">{chunk}</TextLink> })}
      </p>
    </ContentPage>
  );
}
