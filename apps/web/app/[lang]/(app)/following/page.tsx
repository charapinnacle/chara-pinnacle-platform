import { asLocale } from "@/lib/i18n/locale";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ConnectionList } from "@/components/connections/connection-list";
import { PageHeader } from "@/components/layout/page-header";
import { FOLLOWING_HEADING_ID, followedCompanyItem } from "@/lib/connections/list";
import { listFollowedCompanies } from "@/lib/dal/connections";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { followingMessages } from "@/lib/i18n/messages/worker/following";
import { partnerDirectoryPath } from "@/lib/partners/search-params";
import { followingPath, homePath } from "@/lib/routes";
import { parseListCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/following">): Promise<Metadata> {
  return { title: followingMessages((await params).lang).title, robots: { index: false } };
}

// The companies the signed-in user follows (FR-L4 AC8, AC10), personal to them, newest first. A company that is
// suspended, turned its page off or left the directory is not listed while the follow is kept. Nothing is shown while
// release 2a is off; an account that has not chosen its kind finishes that step first.
export default async function FollowingPage({ params, searchParams }: PageProps<"/[lang]/following">) {
  const [{ lang }, { cursor: rawCursor }] = await Promise.all([params, searchParams]);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const user = await requireUser(lang);
  if (user.accountKind === null) redirect(homePath(lang, null));

  const cursor = parseListCursor(rawCursor);
  const { companies, nextCursor } = await listFollowedCompanies(cursor, asLocale(lang));
  const worker = user.accountKind === "worker";
  const t = followingMessages(lang);

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        titleProps={{ id: FOLLOWING_HEADING_ID, tabIndex: -1 }}
        description={t.description}
      />
      <ConnectionList
        mode={{ kind: "following" }}
        items={companies.map((company) => followedCompanyItem(lang, company))}
        headingId={FOLLOWING_HEADING_ID}
        empty={{
          title: t.emptyTitle,
          description: worker ? t.emptyWorker : t.emptyOther,
          href: worker ? `/${lang}/jobs` : partnerDirectoryPath(lang, "recruitment"),
          label: worker ? navigationMessages(lang).links.findJobs : t.findPartners,
        }}
        nextHref={nextCursor ? followingPath(lang, nextCursor) : null}
        firstHref={cursor ? followingPath(lang) : null}
      />
    </div>
  );
}
