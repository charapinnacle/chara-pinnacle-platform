import type { Metadata } from "next";
import { Suspense } from "react";
import { ModerationLog } from "@/components/admin/moderation-log";
import { PageHeader } from "@/components/layout/page-header";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { requirePlatformRole } from "@/lib/dal/session";
import { suspensionsMessages } from "@/lib/i18n/messages/admin/suspensions";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/suspensions">): Promise<Metadata> {
  return { title: suspensionsMessages((await params).lang).title, robots: { index: false } };
}

export default async function SuspensionsPage({ params, searchParams }: PageProps<"/[lang]/admin/suspensions">) {
  const [{ lang }, { after }] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["trust_safety"]);
  const cursor = typeof after === "string" && /^\d{1,15}$/.test(after) ? Number(after) : null;
  const t = suspensionsMessages(lang);

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <Suspense key={cursor ?? "newest"} fallback={<LoadingSkeleton rows={4} />}>
        <ModerationLog lang={lang} after={cursor} />
      </Suspense>
    </div>
  );
}
