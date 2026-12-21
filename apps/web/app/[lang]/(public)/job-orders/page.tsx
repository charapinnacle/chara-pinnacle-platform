import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { getMyOrganizations } from "@/lib/dal/organizations";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { jobOrderLabels } from "@/lib/i18n/messages/network/job-order-labels";
import { jobOrdersInfoMessages } from "@/lib/i18n/messages/network/job-orders-info";
import { notificationKindMessages } from "@/lib/i18n/messages/worker/notification-kinds";
import { rich } from "@/lib/i18n/rich";
import { jobOrdersPath, loginPath, requirementsPath, signUpPath } from "@/lib/routes";
import { jobOrdersPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/job-orders">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_job_orders")) ? jobOrdersPageMetadata(lang) : {};
}

// The Job Orders item of the public Menu (FR-L5, release 2b): what job orders are and who sees them, with the way in for
// each visitor. The job orders themselves are read only by members of listed partners on their company's page (FR-N1),
// so this page shows none of them and no figure. Nothing exists while release 2b is off.
export default async function JobOrdersInfoPage({ params }: PageProps<"/[lang]/job-orders">) {
  const lang = asLocale((await params).lang);
  const t = jobOrdersInfoMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const user = await getCurrentUser();
  const organizations = user?.accountKind === "company" ? await getMyOrganizations(user.id) : [];
  const partners = organizations.filter(({ type, suspended }) => type !== "employer" && !suspended);
  const employer = organizations.find(({ type, suspended }) => type === "employer" && !suspended);

  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.findHeading}>
        {partners.length > 0 ? (
          <ul className="grid gap-3">
            {partners.map((partner) => (
              <li key={partner.slug}>
                <LinkButton href={jobOrdersPath(lang, partner.slug)} variant={partners.length === 1 ? "primary" : "secondary"}>
                  {rich(t.jobOrdersFor, { name: () => <span className="normal-case">{partner.displayName}</span> })}
                </LinkButton>
              </li>
            ))}
          </ul>
        ) : employer ? (
          <p>{rich(t.employerPublishes, { link: (chunk) => <TextLink href={requirementsPath(lang, employer.slug)}>{chunk}</TextLink> })}</p>
        ) : user ? (
          <p>{t.forListed}</p>
        ) : (
          <>
            <p>{t.signInToSee}</p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={loginPath(lang, `/${lang}/job-orders`)}>{navigationMessages(lang).signIn}</LinkButton>
              <LinkButton href={signUpPath(lang, "recruitment_company")} variant="secondary">
                {t.signUpRecruitment}
              </LinkButton>
              <LinkButton href={signUpPath(lang, "staffing_company")} variant="secondary">
                {t.signUpStaffing}
              </LinkButton>
            </div>
          </>
        )}
      </ContentSection>
      <ContentSection heading={t.whoSeesHeading}>
        <p>{t.whoSees}</p>
        <p>{t.newestFirst}</p>
      </ContentSection>
      <ContentSection heading={t.nameHeading}>
        <p>{t.employerName(jobOrderLabels(lang).companyNotNamed)}</p>
      </ContentSection>
      <ContentSection heading={t.emailHeading}>
        <p>{t.emailText(notificationKindMessages(lang).job_order_match)}</p>
      </ContentSection>
    </ContentPage>
  );
}
