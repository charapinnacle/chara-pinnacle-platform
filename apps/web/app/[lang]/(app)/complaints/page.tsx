import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { ComplaintForm } from "@/components/reports/complaint-form";
import { requireUser } from "@/lib/dal/session";
import { myReportsPath } from "@/lib/routes";

export const metadata: Metadata = { title: "Make a complaint", robots: { index: false } };

// Any signed-in user complains about anything that happened on the platform; Trust & Safety answer it on My reports.
export default async function ComplaintPage({ params }: PageProps<"/[lang]/complaints">) {
  const { lang } = await params;
  await requireUser(lang);
  return (
    <div className="grid w-full max-w-2xl gap-section">
      <PageHeader title="Make a complaint" description="Tell us what went wrong. Trust & Safety reads every complaint.">
        <TextLink standalone href={myReportsPath(lang)}>
          My reports
        </TextLink>
      </PageHeader>
      <ComplaintForm lang={lang} />
      <p className="text-body text-muted-foreground">
        How we handle complaints is set out in the{" "}
        <TextLink href={`/${lang}/legal/complaints-and-dispute-process`}>Complaints and Dispute Process</TextLink>.
      </p>
    </div>
  );
}
