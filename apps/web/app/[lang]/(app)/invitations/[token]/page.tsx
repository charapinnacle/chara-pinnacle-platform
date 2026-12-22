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
import { asLocale } from "@/lib/i18n/locale";
import { orgTeamValidationMessages } from "@/lib/i18n/messages/company/org-team-validation";
import { teamInvitationMessages } from "@/lib/i18n/messages/network/invitation-team";
import { rich } from "@/lib/i18n/rich";
import { homePath } from "@/lib/routes";
import { invitationAccountLabel, invitationTokenSchema, workerCannotJoin } from "@/lib/validation/team";

export async function generateMetadata({ params }: PageProps<"/[lang]/invitations/[token]">): Promise<Metadata> {
  return { title: teamInvitationMessages(asLocale((await params).lang)).title, robots: { index: false }, referrer: "no-referrer" };
}

export default async function InvitationPage({ params }: PageProps<"/[lang]/invitations/[token]">) {
  const { lang: rawLang, token } = await params;
  const lang = asLocale(rawLang);
  const t = teamInvitationMessages(lang);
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
      <AuthCard icon={MailCheck} title={t.joinInvitation(preview.organizationName)}>
        <Notice tone="info" role="status">
          {rich(t.forEmail(preview.email, user.email ?? ""), {
            strong: (chunk) => (
              <strong dir="ltr" className="wrap-anywhere">
                {chunk}
              </strong>
            ),
          })}
        </Notice>
        <p className="text-body text-muted-foreground">
          {rich(t.shareLink(preview.email), {
            email: (chunk) => (
              <span dir="ltr" className="wrap-anywhere">
                {chunk}
              </span>
            ),
          })}
        </p>
        <LogoutButton next={`/${lang}/invitations/${parsed.data}`} label={t.logOutAndContinue} className="w-full" />
        <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
          {t.backToDashboard}
        </TextLink>
      </AuthCard>
    );
  }

  if (user && (user.accountKind === "worker" || wrongType)) {
    return (
      <AuthCard icon={MailCheck} title={t.title}>
        <Notice tone="error" role="alert">
          {user.accountKind === "worker"
            ? workerCannotJoin(preview?.organizationType ?? "employer", lang)
            : orgTeamValidationMessages(lang).companyTypeCannotJoin}
        </Notice>
        <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
          {t.backToDashboard}
        </TextLink>
      </AuthCard>
    );
  }
  if (user && user.accountKind === null) redirect(homePath(lang, null));

  if (!parsed.success || !preview) {
    return (
      <AuthCard icon={MailCheck} title={t.title}>
        <Notice tone="error" role="alert">
          {t.noLongerValid}
        </Notice>
        {user ? (
          <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
            {t.backToDashboard}
          </TextLink>
        ) : null}
      </AuthCard>
    );
  }

  return (
    <AuthCard
      icon={MailCheck}
      title={t.join(preview.organizationName)}
      description={t.invitedAs(t.roleInSentence[preview.role], preview.email, formatDate(preview.expiresAt, lang))}
    >
      {user ? (
        <AcceptInvitationButton accept={acceptInvitation.bind(null, parsed.data)} />
      ) : (
        <div className="grid gap-2">
          <TextLink standalone href={`/${lang}/signup?invitation=${parsed.data}`}>
            {t.createAccount(invitationAccountLabel(preview.organizationType, lang))}
          </TextLink>
          <TextLink
            standalone
            href={`/${lang}/login?next=${encodeURIComponent(`/${lang}/invitations/${parsed.data}`)}`}
          >
            {t.haveAccount}
          </TextLink>
        </div>
      )}
    </AuthCard>
  );
}
