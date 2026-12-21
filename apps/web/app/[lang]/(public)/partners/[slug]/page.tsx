import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConnectionActions } from "@/components/connections/connection-actions";
import { RequestWorkforce } from "@/components/connections/request-workforce";
import { SendInquiry } from "@/components/connections/send-inquiry";
import { InviteToRequirement } from "@/components/invitations/invite-to-requirement";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { LinkButton } from "@/components/layout/link-button";
import { PageContainer } from "@/components/layout/page-container";
import { PartnerProfileView } from "@/components/partners/partner-profile-view";
import { ShareLinks } from "@/components/public/share-links";
import { getOrganizationLogoBySlug } from "@/lib/dal/organization-logos";
import { hasConnectionActions } from "@/lib/connections/access";
import { offersStaffing } from "@/lib/connections/contact-actions";
import { getContactEmployer, getContactPartner } from "@/lib/dal/connection-actions";
import { getProfileConnection } from "@/lib/dal/connections";
import { getInviteChoices } from "@/lib/dal/invitations";
import { getPartnerProfile } from "@/lib/dal/partner-profile";
import { getPublicTermsAndRecord } from "@/lib/dal/partner-terms";
import { getAgencyWorkRules, getCountries, getOccupations } from "@/lib/dal/reference";
import { outsideFreeMovement } from "@/lib/compliance/agency-work";
import { isReleased } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { partnersProfileMessages } from "@/lib/i18n/messages/public/partners-profile";
import { loginPath, mfaPath, partnerProfilePath, reportPath, workforceProfilePath } from "@/lib/routes";
import { absoluteUrl, partnerProfileMetadata } from "@/lib/seo/metadata";
import { slugSchema } from "@/lib/validation/team";

// The profile is read once per request (React cache) for the metadata and the page. A slug that cannot exist is not
// looked up, and nothing is read while release 2a is off.
async function loadProfile(slug: string) {
  if (!slugSchema.safeParse(slug).success || !(await isReleased("release_partner_directories"))) return null;
  return getPartnerProfile(slug);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/partners/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const result = await loadProfile(slug);
  if (result?.state === "rate_limited") {
    return { title: partnersProfileMessages(lang).page.tooManyRequests, robots: { index: false, follow: false } };
  }
  return result?.state === "found" ? partnerProfileMetadata(lang, result.profile) : {};
}

// The public profile of a listed recruitment or staffing company (FR-K4), rendered per request so that a change, a
// suspension or a decline shows at once. An unknown slug, a partner that is not public and a switched-off release end in
// the same notFound() (AC2). Over the visitor limit the page says so instead of the profile (AC9).
export default async function PartnerProfilePage({ params, searchParams }: PageProps<"/[lang]/partners/[slug]">) {
  const [{ lang, slug }, { for: forParam }] = await Promise.all([params, searchParams]);
  const [result, user] = await Promise.all([loadProfile(slug), getCurrentUser()]);
  if (!result || result.state === "not_found") notFound();
  const locale = asLocale(lang);
  const t = partnersProfileMessages(locale).page;
  if (result.state === "rate_limited") {
    return (
      <PageContainer layout="centered">
        <AuthCard title={t.rateLimited} />
      </PageContainer>
    );
  }
  const { profile, viewerIsMember } = result;
  const path = partnerProfilePath(lang, profile.slug);
  // A fee demand opens the same report with its category chosen; Trust & Safety handles it first (FR-J3 AC8, FR-S1).
  const report = (
    <div className="flex flex-wrap gap-x-6">
      <TextLink standalone rel="nofollow" href={reportPath(lang, "partner_profile", profile.slug)}>
        {t.reportCompany}
      </TextLink>
      <TextLink standalone rel="nofollow" href={reportPath(lang, "partner_profile", profile.slug, "fee_demanded_from_worker")}>
        {t.reportFeeDemand}
      </TextLink>
    </div>
  );
  const connection = viewerIsMember ? null : await getProfileConnection(profile.slug);
  const connect =
    connection && hasConnectionActions(connection.access) ? (
      <ConnectionActions
        lang={lang}
        organizationId={connection.id}
        name={profile.displayName}
        access={connection.access}
        saved={connection.saved}
        following={connection.following}
        next={path}
      />
    ) : null;
  // Invite to a requirement (FR-O1 AC12) for an owner or admin of employers with an open requirement, while release 2b
  // is on; the employer named by ?for= (a link from one of its pages) comes first.
  const preferred = typeof forParam === "string" && slugSchema.safeParse(forParam).success ? forParam : undefined;
  const choices =
    connection?.id && (await isReleased("release_job_orders")) ? await getInviteChoices([connection.id], preferred) : null;
  const invite =
    choices && connection?.id ? (
      <InviteToRequirement
        lang={lang}
        partner={{ id: connection.id, name: profile.displayName }}
        employers={choices.employers}
        invited={choices.invited[connection.id] ?? {}}
        source="profile"
      />
    ) : null;
  // Send inquiry for any member of the employer Save partner saves for, Request workforce for its owners and admins when
  // the partner offers staffing and release 2b is on too (FR-P2 AC9).
  const employer =
    connection?.id && connection.access.kind === "signed_in" ? await getContactEmployer(connection.access.saveFor) : null;
  const staffing = employer?.manager && offersStaffing(profile.type, profile.serviceTypes) && (await isReleased("release_job_orders"));
  const [occupations, countries, agencyRules] = staffing
    ? await Promise.all([getOccupations(), getCountries(locale), getAgencyWorkRules()])
    : [[], [], []];
  // A rule about non-EU workers matters unless every country this partner sources from is inside free movement.
  const nonEuWorkers = profile.sourceCountries.length === 0 || profile.sourceCountries.some(({ code }) => outsideFreeMovement(code));
  const agencyWorkRules = agencyRules.filter((rule) => nonEuWorkers || !rule.nonEuWorkersOnly);
  // A member of a partner company that may write to this one (D91: recruitment to recruitment or staffing, staffing to
  // recruitment) contacts it with the same inquiry, when the viewer writes for no employer.
  const sender =
    employer ??
    (connection?.id && connection.access.kind === "signed_in"
      ? await getContactPartner({ id: connection.id, type: profile.type })
      : null);
  const sendLabel = employer ? t.sendInquiry : t.contactCompany;
  // The database refuses an owner or admin at aal1, and the redirect would drop what they typed, so they verify first.
  const stepUp = sender?.manager && user?.aal !== "aal2" ? mfaPath(lang, path) : null;
  const contact =
    sender && connection?.id && stepUp ? (
      <div className="grid gap-2">
        <div className="flex flex-wrap gap-3">
          <LinkButton href={stepUp}>{sendLabel}</LinkButton>
          {staffing ? (
            <LinkButton variant="secondary" href={stepUp}>
              {t.requestWorkforce}
            </LinkButton>
          ) : null}
        </div>
        <p className="text-small text-muted-foreground">{t.stepUp}</p>
      </div>
    ) : sender && connection?.id ? (
      <div className="flex flex-wrap gap-3">
        <SendInquiry
          slug={sender.slug}
          senderName={sender.displayName}
          partnerId={connection.id}
          partnerName={profile.displayName}
          label={sendLabel}
        />
        {employer && staffing ? (
          <RequestWorkforce
            slug={employer.slug}
            partnerId={connection.id}
            partnerName={profile.displayName}
            occupations={occupations.map(({ code, label }) => ({ value: code, label }))}
            countries={countries.map(({ code, name }) => ({ value: code, label: name }))}
            defaultDestination={employer.basedInCountry}
            agencyWorkRules={agencyWorkRules}
          />
        ) : null}
      </div>
    ) : null;
  const share = <ShareLinks url={absoluteUrl(path)} />;
  const actions = viewerIsMember ? (
    <div className="grid gap-3">
      <LinkButton href={workforceProfilePath(lang, profile.slug)}>{t.editProfile}</LinkButton>
      {share}
    </div>
  ) : user ? (
    <div className="grid gap-3">
      {contact}
      {invite}
      {connect}
      {share}
      <div className="border-t pt-2">{report}</div>
    </div>
  ) : (
    <div className="grid gap-3">
      <LinkButton href={loginPath(lang, path)}>{t.signInToContact}</LinkButton>
      {connect}
      {share}
      <div className="border-t pt-2">{report}</div>
    </div>
  );
  return (
    <PageContainer layout="page">
      <PartnerProfileView
        lang={lang}
        profile={profile}
        actions={actions}
        termsAndRecord={await getPublicTermsAndRecord(profile.slug)}
        logoPath={await getOrganizationLogoBySlug(profile.slug)}
      />
    </PageContainer>
  );
}
