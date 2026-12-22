import type { Metadata } from "next";
import { GoogleSignIn } from "@/components/auth/google-sign-in";
import { SignupForm } from "@/components/auth/signup-form";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { getSignUpForm } from "@/lib/dal/legal";
import { getInvitationPreview } from "@/lib/dal/team";
import { googleSignInEnabled } from "@/lib/env";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { prefilledEmail } from "@/lib/pending-email";
import { accountChoiceSchema } from "@/lib/validation/sign-up";
import { invitationTokenSchema } from "@/lib/validation/team";

export async function generateMetadata({ params }: PageProps<"/[lang]/signup">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).signUp.title };
}

// A link to /signup?invitation=<token> comes from a team invitation: the address and the account type (that of the inviting
// organisation, FR-J1) are fixed, and
// Continue with Google is not offered, since its sign-up cannot carry the invitation. /signup?kind=worker or
// /signup?kind=company only preselects the account type, which the person can still change; so does a partner type while
// release 2a offers it.
export default async function SignupPage({ params, searchParams }: PageProps<"/[lang]/signup">) {
  const [{ lang }, { documents, attestationWording }, { invitation: token, kind }, defaultEmail] = await Promise.all([
    params,
    getSignUpForm(),
    searchParams,
    prefilledEmail("signup"),
  ]);
  const parsed = invitationTokenSchema.safeParse(token);
  const preview = parsed.success ? await getInvitationPreview(parsed.data) : null;
  const invitation =
    parsed.success && preview
      ? {
          token: parsed.data,
          email: preview.email,
          organizationName: preview.organizationName,
          organizationType: preview.organizationType,
        }
      : undefined;
  const preselected = accountChoiceSchema.safeParse(kind);
  const partners = documents.recruitment_company !== undefined;
  const t = accountMessages(lang).signUp;
  return (
    <AuthCard
      title={t.title}
      footer={
        <p className="flex flex-wrap items-center gap-x-1.5">
          {t.haveAccount}
          <TextLink standalone="flush" href={`/${lang}/login`}>
            {t.logIn}
          </TextLink>
        </p>
      }
    >
      {googleSignInEnabled() && !invitation ? (
        <GoogleSignIn
          note={partners ? t.googleNotePartners : t.googleNote}
        />
      ) : null}
      <SignupForm
        documents={documents}
        attestationWording={attestationWording}
        invitation={invitation}
        preselectedKind={preselected.success && documents[preselected.data] ? preselected.data : undefined}
        defaultEmail={defaultEmail}
      />
    </AuthCard>
  );
}
