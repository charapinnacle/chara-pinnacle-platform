import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { PartnerProfileView } from "@/components/partners/partner-profile-view";
import { getPartnerProfilePreview } from "@/lib/dal/partner-profile";
import { getPublicTermsAndRecord } from "@/lib/dal/partner-terms";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { workforceProfileMessages } from "@/lib/i18n/messages/network/workforce-profile";
import { rich } from "@/lib/i18n/rich";
import { partnerProfilePath, workforceProfilePath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/workforce-profile/preview">): Promise<Metadata> {
  return { title: workforceProfileMessages((await params).lang).previewTitle, robots: { index: false, follow: false } };
}

// The public profile as a member of the partner sees it (FR-K4 AC2), also while the company is in review, declined or
// hidden: the same view the public page renders, with a banner that says whether everyone sees it now. Reading it changes
// nothing, so every member may open it without two-step verification. Release 2a only.
export default async function WorkforceProfilePreviewPage({ params }: PageProps<"/[lang]/org/[slug]/workforce-profile/preview">) {
  const { lang, slug } = await params;
  const t = workforceProfileMessages(lang);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.previewTitle} subject="details" />;
  const [{ profile, isPublic }, termsAndRecord] = await Promise.all([getPartnerProfilePreview(organization.id), getPublicTermsAndRecord(slug)]);
  const banner = (
    <Notice tone={isPublic ? "info" : "warning"} role="status">
      {isPublic ? (
        <p>{rich(t.previewPublic, { link: (chunk) => <TextLink href={partnerProfilePath(lang, slug)}>{chunk}</TextLink> })}</p>
      ) : (
        <p>{t.previewNotPublic}</p>
      )}
      <p className="mt-2">
        <TextLink href={workforceProfilePath(lang, slug)}>{t.backToProfile}</TextLink>
      </p>
    </Notice>
  );
  return <PartnerProfileView lang={lang} profile={profile} banner={banner} termsAndRecord={termsAndRecord} />;
}
