import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { requireUser } from "@/lib/dal/session";
import { suspendedMessages } from "@/lib/i18n/messages/moderation/suspended";
import { homePath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/forbidden">): Promise<Metadata> {
  return { title: suspendedMessages((await params).lang).noAccessTitle, robots: { index: false } };
}

export default async function ForbiddenPage({ params }: PageProps<"/[lang]/forbidden">) {
  const { lang } = await params;
  const user = await requireUser(lang);
  const t = suspendedMessages(lang);
  return (
    <AuthCard icon={ShieldAlert} title={t.noAccessHeading} description={t.noAccessDescription}>
      <TextLink standalone="center" href={homePath(lang, user.accountKind)}>
        {t.backToDashboard}
      </TextLink>
    </AuthCard>
  );
}
