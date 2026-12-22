import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { FocusOnChange } from "@/components/invitations/focus-on-change";
import { FocusOnHash } from "@/components/invitations/focus-on-hash";
import { InvitationAnswer } from "@/components/invitations/invitation-answer";
import { InvitationStatusBadge } from "@/components/invitations/invitation-status";
import { JobOrderView } from "@/components/job-orders/job-order-view";
import { EligibilityError } from "@/components/responses/eligibility-error";
import { EligibilityPanel } from "@/components/responses/eligibility-panel";
import { commitmentBlockFor, limitPromptFor } from "@/components/responses/respond-section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementHistory } from "@/components/requirements/requirement-history";
import { organizationCrumb } from "@/lib/app/navigation";
import { getInvitation, listInvitationChanges } from "@/lib/dal/invitations";
import { getCountries, getIndustries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getResponseEligibility } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { invitationInboxMessages } from "@/lib/i18n/messages/network/invitation-inbox";
import { rich } from "@/lib/i18n/rich";
import { canAnswer } from "@/lib/invitations/presentation";
import { companyPagePath, invitationRespondPath, invitationsPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

// The title of the tab says only "Invitation": nothing of the requirement or the employer leaves the page in its
// metadata.
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/invitations/[id]">): Promise<Metadata> {
  return { title: invitationInboxMessages(asLocale((await params).lang)).metaTitle, robots: { index: false } };
}

// One invitation of a recruitment or staffing company (FR-O1 AC8), for every member while release 2b is on: the
// requirement in full, even private, and the employer's name (the invitation reveals it) while it is pending, accepted
// or responded, with the changes since the invitation (FR-M2 step Edit, V43); only the title and the employer once it is
// declined, withdrawn or expired. The first open marks it seen. Once accepted, the eligibility panel offers Respond (the
// response form, FR-O1 AC8) or names the missing condition; once responded, it links the response (V46).
// An invitation of another company and an unknown id end in the same notFound(), so a competing partner learns nothing.
export default async function InvitationPage({ params }: PageProps<"/[lang]/org/[slug]/invitations/[id]">) {
  const { lang: rawLang, slug, id } = await params;
  const lang = asLocale(rawLang);
  const t = invitationInboxMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.metaTitle} subject="invitations" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const invitation = await getInvitation(organization.id, parsedId.data);
  if (!invitation) notFound();
  const { requirement } = invitation;
  const [countries, industries, changes] = requirement
    ? await Promise.all([getCountries(lang), getIndustries(lang), listInvitationChanges(organization.id, invitation.id).catch(() => null)])
    : [[], [], []];
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };
  const responding = requirement && (invitation.status === "accepted" || invitation.status === "responded");
  const eligibility = responding ? await getResponseEligibility(organization.id, requirement.id).catch(() => "failed" as const) : null;
  const limitPrompt = eligibility && eligibility !== "failed" ? await limitPromptFor(organization, eligibility, lang) : null;
  const commitment = eligibility && eligibility !== "failed" ? await commitmentBlockFor(organization.id, eligibility) : null;
  const messaging = responding && (await isReleased("release_messaging"));

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={invitation.title}
        actions={
          messaging ? (
            <MessageButton contextType="requirement_invitation" contextId={invitation.id} slug={slug} recipient={invitation.employerName} />
          ) : undefined
        }
        breadcrumb={
          <Breadcrumbs
            items={[organizationCrumb(lang, organization), { label: t.title, href: invitationsPath(lang, slug) }, { label: invitation.title }]}
          />
        }
      >
        <p className="text-body text-muted-foreground">
          {rich(t.invitedYourCompany(invitation.employerName, formatDate(invitation.invitedAt, lang)), {
            employer: (chunk) =>
              invitation.employerCompanySlug ? <TextLink href={companyPagePath(lang, invitation.employerCompanySlug)}>{chunk}</TextLink> : chunk,
            time: (chunk) => <time dateTime={invitation.invitedAt}>{chunk}</time>,
          })}
        </p>
      </PageHeader>

      <section aria-labelledby="invitation-status-heading" className="grid gap-3">
        <h2 id="invitation-status-heading" tabIndex={-1} className="text-h2">
          {t.status}
        </h2>
        <FocusOnChange targetId="invitation-status-heading" value={invitation.status} />
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <InvitationStatusBadge status={invitation.status} view="partner" lang={lang} />
          {invitation.answeredAt ? (
            <span className="text-small text-muted-foreground">
              {rich(t.answered(formatDate(invitation.answeredAt, lang)), {
                time: (chunk) => <time dateTime={invitation.answeredAt ?? undefined}>{chunk}</time>,
              })}
            </span>
          ) : null}
        </p>
        <p className="max-w-[65ch] text-body leading-relaxed">{t.nextSteps[invitation.status]}</p>
        {invitation.status === "declined" && invitation.declineReason ? (
          <p className="max-w-[65ch] text-body break-words whitespace-pre-line text-muted-foreground">{t.yourReason(invitation.declineReason)}</p>
        ) : null}
        {requirement && invitation.requirementStatus && invitation.requirementStatus !== "open" ? (
          <Notice tone="info" role="status">
            {t.requirementNotOpen(t.requirementStatusInSentence[invitation.requirementStatus])}
          </Notice>
        ) : null}
      </section>

      {eligibility === "failed" ? (
        <EligibilityError />
      ) : eligibility && requirement ? (
        <EligibilityPanel
          lang={lang}
          slug={slug}
          organization={{ id: organization.id, type: organization.type, canManage: organization.role !== "member", owner: organization.role === "owner" }}
          eligibility={eligibility}
          countryName={(code) => names.countries.get(code) ?? code}
          destinationName={names.countries.get(requirement.countryCode) ?? requirement.countryCode}
          respondHref={invitationRespondPath(lang, slug, invitation.id)}
          limitPrompt={limitPrompt}
          commitment={commitment}
        />
      ) : null}

      {canAnswer(invitation.status) ? <InvitationAnswer slug={slug} invitationId={invitation.id} employerName={invitation.employerName} respondHref={invitationRespondPath(lang, slug, invitation.id)} /> : null}

      {requirement ? <FocusOnHash targetId="changes" /> : null}
      {requirement ? (
        <RequirementHistory
          lang={lang}
          id="changes"
          title={t.changesTitle}
          intro={t.changesIntro}
          empty={t.changesEmpty}
          versions={changes}
          names={names}
        />
      ) : null}

      {requirement ? (
        <section aria-labelledby="invitation-requirement-heading" className="grid gap-4">
          <h2 id="invitation-requirement-heading" className="text-h2">
            {t.theRequirement}
          </h2>
          <JobOrderView order={requirement} names={names} context={{ lang, slug, canManage: organization.role !== "member" }} />
        </section>
      ) : (
        <Notice tone="info" role="status">
          {t.closedNotice}
        </Notice>
      )}

      <p>
        <TextLink standalone href={invitationsPath(lang, slug)}>
          {t.backToInvitations}
        </TextLink>
      </p>
    </div>
  );
}
