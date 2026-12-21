import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorridorList } from "@/components/corridors/corridor-list";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { parseCorridorFilters } from "@/lib/corridors/presentation";
import { listCorridors } from "@/lib/dal/corridors";
import { isReleased } from "@/lib/dal/release";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { corridorMessages } from "@/lib/i18n/messages/public/corridors";
import { corridorsPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/corridors">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_corridors")) ? corridorsPageMetadata(lang) : {};
}

// The Workforce corridors item of the public Menu (brief section 18, release_corridors): every corridor from a source
// country to a destination country with enough listed partners, none hard-coded (OPEN_QUESTIONS.md L2). Rendered per
// request: the address holds the two filters. Not found while the release is off.
export default async function CorridorsPage({ params, searchParams }: PageProps<"/[lang]/corridors">) {
  const [{ lang: segment }, rawParams] = await Promise.all([params, searchParams]);
  if (!(await isReleased("release_corridors"))) notFound();
  const lang = asLocale(segment);
  const t = corridorMessages(lang);
  const list = await listCorridors();
  if (!list) notFound();

  return (
    <PageContainer layout="page" className="grid gap-8">
      <PageHeader title={t.index.title} className="animate-rise">
        <p className="text-body text-muted-foreground">{t.index.lead}</p>
      </PageHeader>
      <CorridorList lang={lang} list={list} filters={parseCorridorFilters(rawParams)} />
      <div className="grid gap-2 text-small text-muted-foreground">
        <p>{t.index.threshold(list.min_count)}</p>
        {list.refreshed_at ? <p>{t.figuresAsOf(formatDateTime(list.refreshed_at, lang))}</p> : null}
      </div>
    </PageContainer>
  );
}
