import type { Metadata } from "next";
import { JobModerationSearch } from "@/components/admin/job-moderation-search";
import { PageHeader } from "@/components/layout/page-header";
import { requirePlatformRole } from "@/lib/dal/session";
import { vacancyModerationMessages } from "@/lib/i18n/messages/admin/vacancy-moderation";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/moderation">): Promise<Metadata> {
  return { title: vacancyModerationMessages((await params).lang).title, robots: { index: false } };
}

export default async function ModerationPage({ params }: PageProps<"/[lang]/admin/moderation">) {
  const { lang } = await params;
  await requirePlatformRole(lang, ["trust_safety"]);
  const t = vacancyModerationMessages(lang);
  return (
    <div className="grid gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{t.intro}</p>
      </PageHeader>
      <JobModerationSearch lang={lang} />
    </div>
  );
}
