import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LinkButton } from "@/components/layout/link-button";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { getMyOrganizations } from "@/lib/dal/organizations";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { jobOrderLabels } from "@/lib/i18n/messages/network/job-order-labels";
import { companyMessages } from "@/lib/i18n/messages/public/companies";
import { rich } from "@/lib/i18n/rich";
import { FIND_COMPANIES_PATH } from "@/lib/public/navigation";
import { findEmployersPath, loginPath, signUpPath } from "@/lib/routes";
import { findCompaniesPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/companies">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_job_orders")) ? findCompaniesPageMetadata(lang) : {};
}

// The Find Companies item of the public Menu (FR-L3 AC8, FR-L5, release 2b). The search itself is Find Employers on the
// company's own pages, for members of listed recruitment and staffing companies: a member of one such company is taken
// there (its plan decides what it sees), a member of several chooses. Everyone else reads what the search is and who may
// use it, and sees no employer and no job order.
export default async function FindCompaniesPage({ params }: PageProps<"/[lang]/companies">) {
  const { lang } = await params;
  if (!(await isReleased("release_job_orders"))) notFound();
  const user = await getCurrentUser();
  const organizations = user?.accountKind === "company" ? await getMyOrganizations(user.id) : [];
  const partners = organizations.filter(({ type, suspended }) => type !== "employer" && !suspended);
  if (partners.length === 1) redirect(findEmployersPath(lang, partners[0].slug));
  const t = companyMessages(lang).find;

  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.findEmployers}>
        {partners.length > 1 ? (
          <ul className="grid gap-3">
            {partners.map((partner) => (
              <li key={partner.slug}>
                <LinkButton href={findEmployersPath(lang, partner.slug)} variant="secondary">
                  {rich(t.findEmployersFor(partner.displayName), { name: (name) => <span className="normal-case">{name}</span> })}
                </LinkButton>
              </li>
            ))}
          </ul>
        ) : user ? (
          <p>{t.partnersOnly}</p>
        ) : (
          <>
            <p>{t.signInOrRegister}</p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={loginPath(lang, `/${lang}/${FIND_COMPANIES_PATH}`)}>{navigationMessages(lang).signIn}</LinkButton>
              <LinkButton href={signUpPath(lang, "company")} variant="secondary" className="h-auto min-h-11 max-w-full py-2.5 text-center whitespace-normal">
                {t.signUpAsPartner}
              </LinkButton>
            </div>
          </>
        )}
      </ContentSection>
      <ContentSection heading={t.whatTheSearchShows}>
        <p>{t.searchShows}</p>
        <p>{t.ordering}</p>
      </ContentSection>
      <ContentSection heading={t.notNamedHeading}>
        <p>{t.notNamed(jobOrderLabels(lang).companyNotNamed)}</p>
        <p>{t.contactOnlyByResponse}</p>
      </ContentSection>
    </ContentPage>
  );
}
