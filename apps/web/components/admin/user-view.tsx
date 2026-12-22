import { notFound } from "next/navigation";
import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { DetailList } from "@/components/layout/detail-list";
import { ModerationForm } from "@/components/admin/moderation-form";
import { PageHeader } from "@/components/layout/page-header";
import { TextLink } from "@/components/forms/text-link";
import { Section } from "@/components/layout/section";
import { getUser } from "@/lib/dal/admin";
import { formatCount, formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { usersMessages } from "@/lib/i18n/messages/admin/users";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { adminPath } from "@/lib/routes";
import type { PlatformRole } from "@/lib/validation/admin";

export async function UserView({ lang, id, roles }: { lang: string; id: string; roles: readonly PlatformRole[] }) {
  const user = await getUser(id);
  if (!user) notFound();
  const t = usersMessages(lang);
  const locale = asLocale(lang);
  const memberRoles = formsMessages(lang).memberRoles;

  return (
    <div className="grid gap-page">
      <PageHeader title={user.displayName ?? user.email}>
        <TextLink standalone href={adminPath(lang, "users")}>
          {t.backToSearch}
        </TextLink>
      </PageHeader>
      <Section id="account" title={t.account}>
        <DetailList
          items={[
            { label: t.details.email, value: <span dir="ltr">{user.email}</span> },
            { label: t.details.userId, value: <span dir="ltr">{user.id}</span> },
            { label: t.details.accountKind, value: user.accountKind ? t.viewKinds[user.accountKind] : t.notChosenYet },
            { label: t.details.status, value: <AccountStatusBadge status={user.status} lang={lang} /> },
            { label: t.details.created, value: formatDateTime(user.createdAt, locale) },
            { label: t.details.applicationsSubmitted, value: formatCount(user.applicationsSubmitted, locale) },
            { label: t.details.vacanciesCreated, value: formatCount(user.vacanciesCreated, locale) },
          ]}
        />
      </Section>
      <Section id="organisations" title={t.organisations}>
        {user.memberships.length === 0 ? (
          <p className="text-body">{t.noOrganisation}</p>
        ) : (
          <ul className="grid gap-2">
            {user.memberships.map((membership) => (
              <li key={membership.organizationId}>
                <TextLink href={adminPath(lang, `organizations/${membership.organizationId}`)}>{membership.name}</TextLink>
                <span className="text-muted-foreground"> · {memberRoles[membership.role]}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>
      {roles.includes("trust_safety") && user.status !== "deletion_pending" ? (
        <Section
          id="standing"
          title={user.status === "suspended" ? t.reinstate : t.suspend}
          description={user.status === "suspended" ? t.reinstateNote : t.suspendNote}
        >
          <ModerationForm target="user" id={user.id} standing={user.status} />
        </Section>
      ) : null}
      {roles.includes("admin") ? (
        <TextLink standalone href={adminPath(lang, `mfa-reset?user=${user.id}`)}>
          {t.resetMfa}
        </TextLink>
      ) : null}
    </div>
  );
}
