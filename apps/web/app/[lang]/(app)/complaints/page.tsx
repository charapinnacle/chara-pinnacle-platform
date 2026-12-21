import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { ComplaintForm } from "@/components/reports/complaint-form";
import { requireUser } from "@/lib/dal/session";
import { complaintMessages } from "@/lib/i18n/messages/reports/complaint";
import { rich } from "@/lib/i18n/rich";
import { myReportsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/complaints">): Promise<Metadata> {
  return { title: complaintMessages((await params).lang).title, robots: { index: false } };
}

// Any signed-in user complains about anything that happened on the platform; Trust & Safety answer it on My reports.
export default async function ComplaintPage({ params }: PageProps<"/[lang]/complaints">) {
  const { lang } = await params;
  await requireUser(lang);
  const t = complaintMessages(lang);
  return (
    <div className="grid w-full max-w-2xl gap-section">
      <PageHeader title={t.title} description={t.description}>
        <TextLink standalone href={myReportsPath(lang)}>
          {t.myReports}
        </TextLink>
      </PageHeader>
      <ComplaintForm />
      <p className="text-body text-muted-foreground">
        {rich(t.process, {
          link: (text) => <TextLink href={`/${lang}/legal/complaints-and-dispute-process`}>{text}</TextLink>,
        })}
      </p>
    </div>
  );
}
