import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/layout/auth-card";
import { getCurrentUser } from "@/lib/dal/session";
import { suspendedMessages } from "@/lib/i18n/messages/moderation/suspended";
import { homePath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/suspended">): Promise<Metadata> {
  return { title: suspendedMessages((await params).lang).suspendedTitle, robots: { index: false } };
}

export default async function SuspendedPage({ params }: PageProps<"/[lang]/suspended">) {
  const { lang } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${lang}/login`);
  if (!user.suspended) redirect(homePath(lang, user.accountKind));
  const t = suspendedMessages(lang);
  return <AuthCard icon={ShieldAlert} title={t.suspendedHeading} description={t.suspendedDescription} />;
}
