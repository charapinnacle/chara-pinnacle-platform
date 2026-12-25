import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkButton } from "@/components/layout/link-button";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { requestWorkersMessages } from "@/lib/i18n/messages/network/request-workers";
import { REQUEST_WORKERS_PATH, STAFFING_DIRECTORY_PATH } from "@/lib/public/navigation";
import { loginPath } from "@/lib/routes";
import { requestWorkersPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/request-workers">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_messaging")) ? requestWorkersPageMetadata(lang) : {};
}

// The Request Workers item of the public Menu (FR-P2 step Request workforce, FR-L5 AC3 and AC10, release 2c). The request
// itself is sent from a staffing partner's profile by an employer's owner or admin; this page says what it does and leads
// to the staffing partners, so it is public and in the sitemap.
export default async function RequestWorkersPage({ params }: PageProps<"/[lang]/request-workers">) {
  const { lang } = await params;
  if (!(await isReleased("release_messaging"))) notFound();
  const user = await getCurrentUser();
  const directories = await isReleased("release_partner_directories");
  const t = requestWorkersMessages(lang);

  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.howHeading}>
        <ol className="grid list-decimal gap-2 ps-5">
          {t.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{t.who}</p>
        <div className="flex flex-wrap gap-3">
          {directories ? <LinkButton href={`/${lang}/${STAFFING_DIRECTORY_PATH}`}>{t.findStaffing}</LinkButton> : null}
          {user ? null : (
            <LinkButton href={loginPath(lang, `/${lang}/${REQUEST_WORKERS_PATH}`)} variant="secondary">
              {navigationMessages(lang).signIn}
            </LinkButton>
          )}
        </div>
      </ContentSection>
      <ContentSection heading={t.fairHeading}>
        <p>{t.fair}</p>
      </ContentSection>
    </ContentPage>
  );
}
