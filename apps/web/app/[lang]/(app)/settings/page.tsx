import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { DeleteAccount } from "@/components/settings/delete-account";
import { DisplayNameForm } from "@/components/settings/display-name-form";
import { SettingsRow, SettingsSection } from "@/components/settings/settings-section";
import { getAccountName } from "@/lib/dal/account";
import { getDeletionStatus } from "@/lib/dal/account-closure";
import { listVerifiedFactors } from "@/lib/dal/mfa";
import { releasedSwitches } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { dataExportPath, homePath, mfaPath, notificationSettingsPath } from "@/lib/routes";

export const metadata: Metadata = { title: "Settings", robots: { index: false } };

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

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title="Settings"
        description="Your account, how you sign in, the emails you get and your data."
        breadcrumb={<Breadcrumbs items={[{ label: "Dashboard", href: homePath(lang, user.accountKind) }, { label: "Settings" }]} />}
      />

      <SettingsSection id="settings-account" title="Account">
        {worker ? (
          <SettingsRow
            label="Name"
            description={name ?? "Not set yet"}
            action={
              <LinkButton href={`/${lang}/passport`} variant="secondary">
                Edit profile
              </LinkButton>
            }
          />
        ) : (
          <SettingsRow label="Name" description="Shown in your account menu and to your team.">
            <DisplayNameForm name={name ?? ""} />
          </SettingsRow>
        )}
        <SettingsRow label="Email address" description={user.email ?? "None"} />
      </SettingsSection>

      <SettingsSection id="settings-security" title="Sign-in and security">
        <SettingsRow
          label="Password"
          description="We email you a link to set a new password."
          action={
            <LinkButton href={`/${lang}/forgot-password`} variant="secondary">
              Change password
            </LinkButton>
          }
        />
        <SettingsRow
          label="Two-step verification"
          description={
            factors.length > 0
              ? `On · ${factors.length === 1 ? "1 device" : `${factors.length} devices`}, the first added ${formatDate(factors[0].createdAt)}`
              : "Off. Owners, admins and staff need it; anyone can turn it on."
          }
          action={
            <LinkButton href={mfaPath(lang)} variant="secondary">
              {factors.length > 0 ? "Manage" : "Turn on"}
            </LinkButton>
          }
        />
      </SettingsSection>

      <SettingsSection id="settings-notifications" title="Notifications">
        <SettingsRow
          label="Emails"
          description="Choose which notifications also reach you by email. Every notification is shown in the app."
          action={
            <LinkButton
              href={typeof org === "string" ? `${notificationSettingsPath(lang)}?org=${encodeURIComponent(org)}` : notificationSettingsPath(lang)}
              variant="secondary"
            >
              Manage emails
            </LinkButton>
          }
        />
      </SettingsSection>

      {released.includes("release_data_export") || deletion ? (
        <SettingsSection id="settings-data" title="Your data">
          {released.includes("release_data_export") ? (
            <SettingsRow
              label="Download my data"
              description="A copy of the personal data we hold about you."
              action={
                <LinkButton href={dataExportPath(lang)} variant="secondary">
                  Request a copy
                </LinkButton>
              }
            />
          ) : null}
          {deletion ? (
            <SettingsRow label="Delete account" description="Ask us to erase your profile and documents. You have time to change your mind.">
              <DeleteAccount {...deletion} />
            </SettingsRow>
          ) : null}
        </SettingsSection>
      ) : null}
    </div>
  );
}
