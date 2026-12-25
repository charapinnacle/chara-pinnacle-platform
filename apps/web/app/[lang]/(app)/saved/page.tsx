import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { SavedList } from "@/components/saved/saved-list";
import { getApplicationStates } from "@/lib/dal/applications";
import { listSavedJobs } from "@/lib/dal/saved-jobs";
import { requireUser } from "@/lib/dal/session";
import { savedMessages } from "@/lib/i18n/messages/worker/saved";
import { SAVED_HEADING_ID, savedPath } from "@/lib/jobs/saved";
import { homePath } from "@/lib/routes";
import { parseListCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/saved">): Promise<Metadata> {
  return { title: savedMessages((await params).lang).title, robots: { index: false } };
}

// For candidates only: a visitor goes to log in (requireUser), a company user gets the same page as for an address that
// does not exist, and an account that has not chosen its kind goes to the step that finishes it.
export default async function SavedPage({ params, searchParams }: PageProps<"/[lang]/saved">) {
  const { lang } = await params;
  const user = await requireUser(lang);
  if (user.accountKind === null) redirect(homePath(lang, null));
  if (user.accountKind !== "worker") notFound();

  const cursor = parseListCursor((await searchParams).cursor);
  const { jobs, nextCursor } = await listSavedJobs(cursor);
  const states = await getApplicationStates(jobs.map((job) => job.id));
  const applications = Object.fromEntries([...states].filter(([, state]) => state.status !== "withdrawn"));
  const t = savedMessages(lang);

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        titleProps={{ id: SAVED_HEADING_ID, tabIndex: -1 }}
        description={t.description}
      />
      <SavedList
        lang={lang}
        jobs={jobs}
        applications={applications}
        nextHref={nextCursor ? savedPath(lang, nextCursor) : null}
        firstHref={cursor ? savedPath(lang) : null}
      />
    </div>
  );
}
