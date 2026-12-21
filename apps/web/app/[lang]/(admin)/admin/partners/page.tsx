import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PartnerReviewQueue } from "@/components/admin/partner-review-queue";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { isReleased } from "@/lib/dal/release";
import { requirePlatformRole } from "@/lib/dal/session";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { partnerReviewsMessages } from "@/lib/i18n/messages/admin/partner-reviews";
import { queueCursorSchema } from "@/lib/validation/partner-review";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/partners">): Promise<Metadata> {
  return { title: adminMessages((await params).lang).nav.partners, robots: { index: false } };
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// The queue "Partners to review" (FR-J4 AC1): Trust & Safety decide; a Verification Reviewer and a Platform Administrator
// read it. Release 2a only. The address is the state: the cursor the page continues after.
export default async function PartnerReviewsPage({ params, searchParams }: PageProps<"/[lang]/admin/partners">) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["trust_safety", "verification_reviewer", "admin"]);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const cursor = queueCursorSchema.safeParse(first(query.after) ?? "");
  const after = cursor.success ? cursor.data : null;
  const decided = first(query.decided) === "1";
  const t = partnerReviewsMessages(lang);

  return (
    <div className="grid gap-page">
      <PageHeader title={t.queueTitle}>
        <p className="text-body text-muted-foreground">{t.queueLead}</p>
      </PageHeader>
      <Suspense key={`${after?.at ?? ""}-${after?.id ?? ""}-${decided}`} fallback={<LoadingSkeleton rows={4} />}>
        <PartnerReviewQueue lang={lang} after={after} decided={decided} />
      </Suspense>
    </div>
  );
}
