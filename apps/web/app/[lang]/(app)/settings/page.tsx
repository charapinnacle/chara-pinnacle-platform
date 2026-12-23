import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { DeleteAccount } from "@/components/settings/delete-account";
import { DisplayNameForm } from "@/components/settings/display-name-form";
import { LanguageChoice } from "@/components/settings/language-choice";
import { SettingsRow, SettingsSection } from "@/components/settings/settings-section";
import { getAccountName } from "@/lib/dal/account";
import { getDeletionStatus } from "@/lib/dal/account-closure";
import { listVerifiedFactors } from "@/lib/dal/mfa";
import { releasedSwitches } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { settingsMessages } from "@/lib/i18n/messages/worker/settings";
import { dataExportPath, homePath, mfaPath, notificationSettingsPath, settingsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/settings">): Promise<Metadata> {
  return { title: navigationMessages((await params).lang).app.settings, robots: { index: false } };
}

// The settings of the person, whatever their account: who they are, how they sign in, what they are told and their data.
// A candidate's name is the one on the passport and is edited there; a company user sets the name shown to their team.
export default async function SettingsPage({ params, searchParams }: PageProps<"/[lang]/settings">) {
  const { lang } = await params;
  const { org } = await searchParams;
  // A candidate who still has to accept a new version of the terms can ask for deletion all the same.
  const user = await requireUser(lang, { consentGate: false });
  const worker = user.accountKind === "worker";
  const [name, factors, released, deletion] = await Promise.all([
    getAccountName(user),
    listVerifiedFactors(lang),
    releasedSwitches(),
    worker ? getDeletionStatus() : null,
  ]);
  const t = settingsMessages(lang);
  const nav = navigationMessages(lang).app;
  const orgQuery = typeof org === "string" ? `?org=${encodeURIComponent(org)}` : "";

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={nav.settings}
        description={t.description}
        breadcrumb={<Breadcrumbs items={[{ label: nav.dashboard, href: homePath(lang, user.accountKind) }, { label: nav.settings }]} />}
      />

      <SettingsSection id="settings-account" title={nav.account}>
        {worker ? (
          <SettingsRow
            label={t.name}
            description={name ?? t.notSetYet}
            action={
              <LinkButton href={`/${lang}/passport`} variant="secondary">
                {nav.editProfile}
              </LinkButton>
            }
          />
        ) : (
          <SettingsRow label={t.name} description={t.nameDescription}>
            <DisplayNameForm name={name ?? ""} />
          </SettingsRow>
        )}
        <SettingsRow label={t.emailAddress} description={user.email ? <span dir="ltr">{user.email}</span> : t.none} />
        {released.includes("release_languages") ? (
          <SettingsRow label={siteMessages(lang).language} description={t.languageDescription}>
            <LanguageChoice lang={asLocale(lang)} path={`${settingsPath(lang)}${orgQuery}`} />
          </SettingsRow>
        ) : null}
      </SettingsSection>

      <SettingsSection id="settings-security" title={t.security}>
        <SettingsRow
          label={t.password}
          description={t.passwordDescription}
          action={
            <LinkButton href={`/${lang}/forgot-password`} variant="secondary">
              {t.changePassword}
            </LinkButton>
          }
        />
        <SettingsRow
          label={t.twoStep}
          description={factors.length > 0 ? t.twoStepOn(factors.length, formatDate(factors[0].createdAt, asLocale(lang))) : t.twoStepOff}
          action={
            <LinkButton href={mfaPath(lang)} variant="secondary">
              {factors.length > 0 ? t.manage : t.turnOn}
            </LinkButton>
          }
        />
      </SettingsSection>

      <SettingsSection id="settings-notifications" title={t.notifications}>
        <SettingsRow
          label={t.emails}
          description={t.emailsDescription}
          action={
            <LinkButton
              href={`${notificationSettingsPath(lang)}${orgQuery}`}
              variant="secondary"
            >
              {t.manageEmails}
            </LinkButton>
          }
        />
      </SettingsSection>

      {released.includes("release_data_export") || deletion ? (
        <SettingsSection id="settings-data" title={t.yourData}>
          {released.includes("release_data_export") ? (
            <SettingsRow
              label={t.downloadMyData}
              description={t.downloadDescription}
              action={
                <LinkButton href={dataExportPath(lang)} variant="secondary">
                  {t.requestCopy}
                </LinkButton>
              }
            />
          ) : null}
          {deletion ? (
            <SettingsRow label={t.deleteAccount} description={t.deleteDescription}>
              <DeleteAccount {...deletion} />
            </SettingsRow>
          ) : null}
        </SettingsSection>
      ) : null}
    </div>
  );
}
