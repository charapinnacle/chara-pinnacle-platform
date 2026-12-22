import type { Metadata } from "next";
import { Users } from "lucide-react";
import { notFound } from "next/navigation";
import * as z from "zod";
import { Card } from "@/components/layout/card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { InviteDialog } from "@/components/team/invite-dialog";
import { MemberActions } from "@/components/team/member-actions";
import { ResendInvitation } from "@/components/team/resend-invitation";
import { TransferOwnership, TransferResponse } from "@/components/team/ownership-transfer";
import { organizationCrumb } from "@/lib/app/navigation";
import { isReleased } from "@/lib/dal/release";
import { getAllowance, getInvitations, getMembers, getPendingTransfer, type TeamMember } from "@/lib/dal/team";
import { requireOrgRole, roleRank } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { orgMembersMessages } from "@/lib/i18n/messages/company/org-members";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { billingPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/members">): Promise<Metadata> {
  const { lang } = await params;
  return { title: orgMembersMessages(lang).title, robots: { index: false } };
}

function displayName(member: TeamMember, lang: Locale): string {
  return member.name ?? member.email ?? orgMembersMessages(lang).teamMember;
}

function mfaStatus(member: TeamMember, lang: Locale): string {
  const t = orgMembersMessages(lang);
  if (member.role === "member") return t.notRequired;
  return member.mfaEnrolled ? t.enrolled : t.notEnrolled;
}

// The team of an employer (FR-A5) or of a recruitment or staffing company (FR-J1 AC9), whose team page is part of release
// 2a like its other pages. Owners and admins are at aal2 here (requireOrgRole sends them to the two-step page).
export default async function MembersPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/members">) {
  const [{ lang: pageLang, slug }, { after }] = await Promise.all([params, searchParams]);
  const lang = asLocale(pageLang);
  const t = orgMembersMessages(lang);
  const roles = formsMessages(lang).memberRoles;
  const { user, organization } = await requireOrgRole(lang, slug, "member", { partner: "either" });
  const partner = organization.type !== "employer";
  if (partner && !(await isReleased("release_partner_directories"))) notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.title} subject="team members" />;
  const manager = organization.role !== "member";
  const cursor = z.uuid().safeParse(after);

  const [page, invitations, allowance, transfer] = await Promise.all([
    getMembers(organization.id, cursor.success ? cursor.data : null),
    manager ? getInvitations(organization.id) : [],
    manager ? getAllowance(organization.id) : null,
    getPendingTransfer(organization.id),
  ]);
  const members = page.members.toSorted((a, b) => roleRank[b.role] - roleRank[a.role]);
  const nameOf = (userId: string) => {
    const member = page.members.find((entry) => entry.userId === userId);
    return member ? displayName(member, lang) : t.aTeamMember;
  };
  const onlyOwner = members.length === 1 && !cursor.success && invitations.length === 0;
  const candidates = members
    .filter((member) => member.role !== "owner")
    .map((member) => ({ value: member.userId, label: displayName(member, lang) }));
  const invite = allowance ? (
    <InviteDialog slug={slug} billingHref={billingPath(lang, slug)} allowance={allowance} />
  ) : null;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={organization.displayName}
        actions={!onlyOwner ? invite : null}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.title }]} />}
      />

      {transfer?.toUserId === user.id ? (
        <Notice tone="info" role="status" className="grid gap-3">
          <p>{t.askedToBecomeOwner(nameOf(transfer.fromUserId), organization.displayName, formatDate(transfer.expiresAt, lang))}</p>
          <TransferResponse slug={slug} mode="accept" />
        </Notice>
      ) : null}
      {transfer && organization.role === "owner" ? (
        <Notice tone="info" role="status" className="grid gap-3">
          <p>{t.waitingFor(nameOf(transfer.toUserId), formatDate(transfer.expiresAt, lang))}</p>
          <TransferResponse slug={slug} mode="cancel" />
        </Notice>
      ) : null}

      {onlyOwner ? (
        <EmptyState
          icon={Users}
          title={t.onlyMemberTitle}
          description={partner ? t.onlyMemberPartner : t.onlyMemberEmployer}
        >
          {invite}
        </EmptyState>
      ) : null}

      <section aria-labelledby="members-heading" className="grid gap-3">
        <h2 id="members-heading" className="text-h2">
          {t.members}
        </h2>
        <ul className="grid gap-3">
          {members.map((member) => (
            <Card as="li" key={member.userId}>
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div className="min-w-0">
                  <p className="font-medium break-words">
                    {member.name ?? (member.email ? <span dir="ltr">{member.email}</span> : t.teamMember)}
                  </p>
                  {member.name && member.email ? (
                    <p className="text-small break-all text-muted-foreground">
                      <span dir="ltr">{member.email}</span>
                    </p>
                  ) : null}
                </div>
                <p className="text-small text-muted-foreground">
                  <span className="font-medium text-foreground">{roles[member.role]}</span>
                  {manager ? <> · {t.twoStep}: {mfaStatus(member, lang)}</> : null}
                </p>
              </div>
              {manager && member.role !== "owner" && member.userId !== user.id ? (
                <MemberActions slug={slug} userId={member.userId} name={displayName(member, lang)} role={member.role} />
              ) : null}
            </Card>
          ))}
        </ul>
        {page.nextCursor ? (
          <TextLink standalone href={`/${lang}/org/${slug}/members?after=${page.nextCursor}`}>
            {t.showMore}
          </TextLink>
        ) : null}
        {cursor.success ? (
          <TextLink standalone href={`/${lang}/org/${slug}/members`}>
            {t.backToFirst}
          </TextLink>
        ) : null}
      </section>

      {manager && invitations.length > 0 ? (
        <section aria-labelledby="invitations-heading" className="grid gap-3">
          <h2 id="invitations-heading" className="text-h2">
            {t.invitations}
          </h2>
          <ul className="grid gap-3">
            {invitations.map((invitation) => (
              <Card as="li" key={invitation.id} className="flex flex-wrap items-center justify-between">
                <div className="min-w-0">
                  <p className="font-medium break-all">
                    <span dir="ltr">{invitation.email}</span>
                  </p>
                  <p className="text-small text-muted-foreground">
                    {roles[invitation.role]} ·{" "}
                    {invitation.expired
                      ? t.expired
                      : invitation.open
                        ? t.pendingExpires(formatDate(invitation.expiresAt, lang))
                        : t.noLongerValid}
                  </p>
                </div>
                {!invitation.open ? (
                  <ResendInvitation slug={slug} email={invitation.email} role={invitation.role} />
                ) : null}
              </Card>
            ))}
          </ul>
        </section>
      ) : null}

      {organization.role === "owner" && candidates.length > 0 && !transfer ? (
        <section aria-labelledby="ownership-heading" className="grid gap-3">
          <h2 id="ownership-heading" className="text-h2">
            {t.ownership}
          </h2>
          <p className="text-body text-muted-foreground">{t.ownershipIntro}</p>
          <div>
            <TransferOwnership slug={slug} candidates={candidates} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
