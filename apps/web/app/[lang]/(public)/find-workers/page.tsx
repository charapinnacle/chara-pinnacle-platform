import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkButton } from "@/components/layout/link-button";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { getMyOrganizations } from "@/lib/dal/organizations";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { findWorkersPublicMessages } from "@/lib/i18n/messages/network/find-workers-public";
import { rich } from "@/lib/i18n/rich";
import { FIND_WORKERS_PATH } from "@/lib/public/navigation";
import { findWorkersPath, loginPath } from "@/lib/routes";
import { findWorkersPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/find-workers">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_find_workers")) ? findWorkersPageMetadata(lang) : {};
}

// The Find Workers item of the public Menu (FR-Q2 AC11, FR-L5, release 2c). The search itself is on each organisation's
// own pages, for members of employers and listed recruitment and staffing companies on a paid plan; this page says what
// it is and who may use it, offers a company member the search of each of its organisations, and shows no worker.
export default async function FindWorkersPublicPage({ params }: PageProps<"/[lang]/find-workers">) {
  const { lang } = await params;
  if (!(await isReleased("release_find_workers"))) notFound();
  const user = await getCurrentUser();
  const organizations = user?.accountKind === "company" ? await getMyOrganizations(user.id) : [];
  const active = organizations.filter(({ suspended }) => !suspended);
  const t = findWorkersPublicMessages(lang);

  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.searchHeading}>
        {active.length > 0 ? (
          <ul className="grid gap-3">
            {active.map((organization) => (
              <li key={organization.slug}>
                <LinkButton href={findWorkersPath(lang, organization.slug)} variant="secondary">
                  {rich(t.findWorkersFor(organization.displayName), { name: (chunk) => <span className="normal-case">{chunk}</span> })}
                </LinkButton>
              </li>
            ))}
          </ul>
        ) : user?.accountKind === "worker" ? (
          <>
            <p>{t.workerNote}</p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={`/${lang}/passport#find-workers`} variant="secondary">
                {t.inPassport}
              </LinkButton>
            </div>
          </>
        ) : user ? (
          <p>{t.otherNote}</p>
        ) : (
          <>
            <p>{t.visitorNote}</p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={loginPath(lang, `/${lang}/${FIND_WORKERS_PATH}`)}>{navigationMessages(lang).signIn}</LinkButton>
              <LinkButton href={`/${lang}/pricing`} variant="secondary">
                {t.seePlans}
              </LinkButton>
            </div>
          </>
        )}
      </ContentSection>
      <ContentSection heading={t.cardHeading}>
        <p>{t.cardShows}</p>
        <p>{t.cardNever}</p>
      </ContentSection>
      <ContentSection heading={t.fairHeading}>
        <p>{t.fairFilters}</p>
        <p>{t.fairRules}</p>
      </ContentSection>
    </ContentPage>
  );
}
