import { notFound } from "next/navigation";
import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { JobModerationBadge } from "@/components/admin/job-moderation-badge";
import { DetailList } from "@/components/layout/detail-list";
import { ModerationForm } from "@/components/admin/moderation-form";
import { PartnerModerationDetails } from "@/components/admin/partner-moderation-details";
import { PartnerProfileModerationForm } from "@/components/admin/partner-profile-moderation-form";
import { PageHeader } from "@/components/layout/page-header";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { TextLink } from "@/components/forms/text-link";
import { Section } from "@/components/layout/section";
import { getOrganization } from "@/lib/dal/admin";
import { getPartnerModeration } from "@/lib/dal/admin-reports";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { organizationsMessages } from "@/lib/i18n/messages/admin/organizations";
import { vacancyModerationMessages } from "@/lib/i18n/messages/admin/vacancy-moderation";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { isJobStatus } from "@/lib/jobs/presentation";
import { adminPath } from "@/lib/routes";
import type { PlatformRole } from "@/lib/validation/admin";

export async function OrganizationView({ lang, id, roles }: { lang: string; id: string; roles: readonly PlatformRole[] }) {
  const [organization, partner] = await Promise.all([getOrganization(id), getPartnerModeration(id)]);
  if (!organization) notFound();
  const canDecide = roles.includes("trust_safety");
  const t = organizationsMessages(lang);
  const locale = asLocale(lang);
  const jobStatuses = vacancyModerationMessages(lang).statuses;
  const memberRoles = formsMessages(lang).memberRoles;

  return (
    <div className="grid gap-page">
      <PageHeader title={organization.displayName}>
        <TextLink standalone href={adminPath(lang, "organizations")}>
          {t.backToSearch}
        </TextLink>
      </PageHeader>
      <Section id="organisation" title={t.organisation}>
        <DetailList
          items={[
            { label: t.details.legalName, value: organization.legalName },
            { label: t.details.addressName, value: <span dir="ltr">{organization.slug}</span> },
            { label: t.details.organisationId, value: <span dir="ltr">{organization.id}</span> },
            { label: t.details.status, value: <AccountStatusBadge status={organization.status} lang={lang} /> },
          ]}
        />
      </Section>
      <Section id="members" title={t.members}>
        <ResultsTable caption={t.members} columns={t.memberColumns}>
          {organization.members.map((member) => (
            <tr key={member.userId}>
              <td className={`${cell} wrap-break-word`}>
                <TextLink href={adminPath(lang, `users/${member.userId}`)}>{member.displayName ?? <span dir="ltr">{member.userId}</span>}</TextLink>
              </td>
              <td className={cell}>{memberRoles[member.role]}</td>
              <td className={cell}>{member.acceptedAt ? formatShortDate(member.acceptedAt, locale) : t.notAccepted}</td>
            </tr>
          ))}
        </ResultsTable>
      </Section>
      <Section id="vacancies" title={t.vacancies} description={t.vacanciesNote}>
        {organization.vacancies.length === 0 ? (
          <p className="text-body">{t.noVacancies}</p>
        ) : (
          <ResultsTable caption={t.vacancies} columns={t.vacancyColumns}>
            {organization.vacancies.map((vacancy) => (
              <tr key={vacancy.id}>
                <td className={`${cell} break-words`}>
                  {roles.includes("trust_safety") ? (
                    <TextLink href={adminPath(lang, `moderation/${vacancy.id}`)}>{vacancy.title}</TextLink>
                  ) : (
                    vacancy.title
                  )}
                </td>
                <td className={cell}>{isJobStatus(vacancy.status) ? jobStatuses[vacancy.status] : vacancy.status}</td>
                <td className={cell}>
                  <JobModerationBadge state={vacancy.moderationState} lang={lang} />
                </td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </Section>
      {partner ? (
        <Section
          id="partner-profile"
          title={t.partnerProfile}
          description={t.partnerProfileNote}
        >
          <DetailList items={[{ label: t.visibility, value: <JobModerationBadge state={partner.moderationState} lang={lang} /> }]} />
          {canDecide && (partner.moderationState === "visible" || partner.moderationState === "hidden") ? (
            <PartnerProfileModerationForm id={organization.id} action={partner.moderationState === "visible" ? "hide" : "unhide"} />
          ) : null}
          <PartnerModerationDetails lang={lang} partner={partner} headingLevel={3} />
        </Section>
      ) : null}
      {canDecide ? (
        <Section
          id="standing"
          title={organization.status === "suspended" ? t.reinstate : t.suspend}
          description={organization.status === "suspended" ? t.reinstateNote : t.suspendNote}
        >
          <ModerationForm target="organization" id={organization.id} standing={organization.status} />
        </Section>
      ) : null}
    </div>
  );
}
