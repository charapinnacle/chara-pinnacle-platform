import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConnectionList } from "@/components/connections/connection-list";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { organizationCrumb } from "@/lib/app/navigation";
import { SAVED_PARTNERS_HEADING_ID, savedPartnerItem } from "@/lib/connections/list";
import { listSavedPartners } from "@/lib/dal/connections";
import { getInviteChoices } from "@/lib/dal/invitations";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { savedPartnersMessages } from "@/lib/i18n/messages/network/saved-partners";
import { partnerDirectoryPath } from "@/lib/partners/search-params";
import { savedPartnersPath } from "@/lib/routes";
import { parseListCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/saved-partners">): Promise<Metadata> {
  return { title: savedPartnersMessages((await params).lang).title, robots: { index: false } };
}

// The partners an employer saved (FR-L4 AC10), shared by its members, newest first. A partner that left the directory
// is not listed while its row is kept. Nothing is shown while release 2a is off. While release 2b is on, an owner or admin
// invites a saved partner to an open requirement of any employer they manage, this one first (FR-O1 AC12).
export default async function SavedPartnersPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/saved-partners">) {
  const [{ lang: rawLang, slug }, { cursor: rawCursor }] = await Promise.all([params, searchParams]);
  const lang = asLocale(rawLang);
  const t = savedPartnersMessages(lang);
  if (!(await isReleased("release_partner_directories"))) notFound();
  // A partner organisation saves no partners: its members get the same answer as an outsider.
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.title} subject="saved partners" />;

  const cursor = parseListCursor(rawCursor);
  const { partners, nextCursor } = await listSavedPartners(organization.id, cursor, lang);
  const choices =
    organization.role !== "member" && partners.length > 0 && (await isReleased("release_job_orders"))
      ? await getInviteChoices(
          partners.map((partner) => partner.id),
          organization.slug,
        )
      : null;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        titleProps={{ id: SAVED_PARTNERS_HEADING_ID, tabIndex: -1 }}
        description={t.description}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.title }]} />}
      />
      <ConnectionList
        mode={{ kind: "saved", organizationId: organization.id }}
        items={partners.map((partner) => savedPartnerItem(lang, partner))}
        headingId={SAVED_PARTNERS_HEADING_ID}
        empty={{
          title: t.emptyTitle,
          description: t.emptyDescription,
          href: partnerDirectoryPath(lang, "recruitment"),
          label: t.findRecruitmentPartners,
        }}
        nextHref={nextCursor ? savedPartnersPath(lang, slug, nextCursor) : null}
        firstHref={cursor ? savedPartnersPath(lang, slug) : null}
        invite={choices ? { ...choices, lang } : null}
      />
    </div>
  );
}
