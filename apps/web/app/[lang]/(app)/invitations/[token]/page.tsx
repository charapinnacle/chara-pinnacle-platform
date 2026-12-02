import type { Metadata } from "next";
import { MailCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/auth/logout-button";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { AcceptInvitationButton } from "@/components/team/accept-invitation-button";
import { acceptInvitation } from "@/lib/actions/team";
import { getCurrentUser, requireUser } from "@/lib/dal/session";
import { getInvitationPreview } from "@/lib/dal/team";
import { formatDate } from "@/lib/i18n/format";
import { homePath } from "@/lib/routes";
import {
  COMPANY_TYPE_CANNOT_JOIN,
  invitationAccounts,
  invitationTokenSchema,
  roleLabels,
  workerCannotJoin,
} from "@/lib/validation/team";

export const metadata: Metadata = {
  title: "Team invitation",
  robots: { index: false },
  referrer: "no-referrer",
};

export default async function InvitationPage({ params }: PageProps<"/[lang]/invitations/[token]">) {
  const { lang, token } = await params;
  const parsed = invitationTokenSchema.safeParse(token);
  const preview = parsed.success ? await getInvitationPreview(parsed.data) : null;
  const signedIn = (await getCurrentUser()) !== null;
  const user = signedIn ? await requireUser(lang) : null;
  // An account joins only an organisation of the type it registered as (FR-J1): an employer account an employer, a
  // recruitment or staffing company account a company of its own type.
  const wrongType =
    user?.accountKind === "company" && preview !== null && (user.intendedOrganizationType ?? "employer") !== preview.organizationType;

  // Someone signed in with another address, such as the person who sent the invitation opening the link they copied:
  // the invitation can only be accepted by the account of the invited address, so the page says whose it is.
  if (user && preview && user.email?.toLowerCase() !== preview.email.toLowerCase()) {
    return (
      <AuthCard icon={MailCheck} title={`Invitation to join ${preview.organizationName}`}>
        <Notice tone="info" role="status">
          This invitation is for <strong className="wrap-anywhere">{preview.email}</strong>. You are logged in as{" "}
          <strong className="wrap-anywhere">{user.email}</strong>, so you cannot accept it.
        </Notice>
        <p className="text-body text-muted-foreground">
          If you sent this invitation, share the link with the person it is for. If it is for you, log out and open it again
          with {preview.email}.
        </p>
        <LogoutButton next={`/${lang}/invitations/${parsed.data}`} label="Log out and continue" className="w-full" />
        <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
          Back to your dashboard
        </TextLink>
      </AuthCard>
    );
  }

  if (user && (user.accountKind === "worker" || wrongType)) {
    return (
      <AuthCard icon={MailCheck} title="Team invitation">
        <Notice tone="error" role="alert">
          {user.accountKind === "worker" ? workerCannotJoin(preview?.organizationType ?? "employer") : COMPANY_TYPE_CANNOT_JOIN}
        </Notice>
        <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
          Back to your dashboard
        </TextLink>
      </AuthCard>
    );
  }
  if (user && user.accountKind === null) redirect(homePath(lang, null));

  if (!parsed.success || !preview) {
    return (
      <AuthCard icon={MailCheck} title="Team invitation">
        <Notice tone="error" role="alert">
          This invitation is no longer valid. Ask the person who invited you for a new link.
        </Notice>
        {user ? (
          <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
            Back to your dashboard
          </TextLink>
        ) : null}
      </AuthCard>
    );
  }

  return (
    <AuthCard
      icon={MailCheck}
      title={`Join ${preview.organizationName}`}
      description={`You are invited as ${roleLabels[preview.role].toLowerCase()}. The invitation was sent to ${preview.email} and is valid until ${formatDate(preview.expiresAt)}.`}
    >
      {user ? (
        <AcceptInvitationButton accept={acceptInvitation.bind(null, parsed.data)} />
      ) : (
        <div className="grid gap-2">
          <TextLink standalone href={`/${lang}/signup?invitation=${parsed.data}`}>
            Create {invitationAccounts[preview.organizationType].label}
          </TextLink>
          <TextLink
            standalone
            href={`/${lang}/login?next=${encodeURIComponent(`/${lang}/invitations/${parsed.data}`)}`}
          >
            I already have an account
          </TextLink>
        </div>
      )}
    </AuthCard>
  );
}
