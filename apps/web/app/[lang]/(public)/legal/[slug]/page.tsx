import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { SettingDetails } from "@/components/public/setting-details";
import { getLegalDocument } from "@/lib/dal/legal";
import { isReleased } from "@/lib/dal/release";
import { getPublicSettings } from "@/lib/dal/settings";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { legalMessages } from "@/lib/i18n/messages/public/legal";
import { parseLegalBody } from "@/lib/public/legal-body";
import { partnerLegalSlugs } from "@/lib/public/navigation";
import { PRIVACY_FIELDS, PRIVACY_POLICY_SLUG, settingRows } from "@/lib/public/setting-rows";
import { legalPageMetadata } from "@/lib/seo/metadata";
import { displayTitle } from "@/lib/validation/consents";
import { cn } from "@/lib/utils";

// A partner document has no page while release 2a is off (lib/public/navigation.ts); only then is the switch read.
async function findDocument(slug: string) {
  if (partnerLegalSlugs.includes(slug) && !(await isReleased("release_partner_directories"))) return null;
  const document = await getLegalDocument(slug);
  return document && { ...document, title: displayTitle(document.title) };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const document = await findDocument(slug);
  return document ? legalPageMetadata(lang, slug, document) : {};
}

type Heading = { id: string; text: string };

// The text of a document, its title and its change summaries are English on every page: marked as such, they are read
// with English pronunciation and run left to right in an Arabic page.
type English = { lang?: "en"; dir?: "ltr" };

const CONTENTS_FROM = 3;

function Contents({ lang, english, headings }: { lang: Locale; english: English; headings: Heading[] }) {
  return (
    <nav aria-labelledby="legal-contents" className="grid content-start gap-3 rounded-xl border bg-card p-card text-small lg:sticky lg:top-8 lg:border-0 lg:bg-transparent lg:p-0">
      <h2 id="legal-contents" className="text-eyebrow text-brand-ink uppercase">
        {legalMessages(lang).onThisPage}
      </h2>
      <ol {...english} className="grid gap-1 lg:border-s">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="-ms-px inline-flex min-h-9 items-center border-s-2 border-transparent ps-3 text-muted-foreground transition-colors duration-150 hover:border-brand hover:text-foreground"
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function LegalPage({
  params,
}: PageProps<"/[lang]/legal/[slug]">) {
  const { lang: segment, slug } = await params;
  const lang = asLocale(segment);
  const document = await findDocument(slug);
  if (!document) notFound();
  const t = legalMessages(lang);
  const english: English = lang === "en" ? {} : { lang: "en", dir: "ltr" };
  const contacts = slug === PRIVACY_POLICY_SLUG ? settingRows(await getPublicSettings(), PRIVACY_FIELDS, lang) : [];
  let sections = 0;
  const blocks = parseLegalBody(document.body).map((block) =>
    block.kind === "heading" ? { ...block, id: `section-${++sections}` } : { ...block, id: null },
  );
  const headings = blocks.flatMap(({ kind, id, text }) => (kind === "heading" && id ? [{ id, text }] : []));
  const withContents = headings.length >= CONTENTS_FROM;
  return (
    <PageContainer layout="page">
      <article
        className={cn(
          "grid max-w-[65ch] animate-rise gap-8",
          withContents && "lg:max-w-none lg:grid-cols-[minmax(0,65ch)_14rem] lg:justify-between lg:gap-x-16",
        )}
      >
        <PageHeader size="display" title={document.title} titleProps={english} className="gap-2 border-b pb-6 lg:col-start-1">
          <p className="text-small text-muted-foreground">{t.versionPublished(document.version, formatDate(document.publishedAt, lang))}</p>
          <p className="text-small leading-6">
            <span className="font-medium">{t.whatChanged}</span> <span {...english}>{document.changeSummary}</span>
          </p>
          {lang === "en" ? null : (
            <Notice role="note" tone="info" className="mt-2">
              {t.documentEnglishOnly}
            </Notice>
          )}
        </PageHeader>
        {withContents ? (
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Contents lang={lang} english={english} headings={headings} />
          </div>
        ) : null}
        <div className="grid content-start gap-8 lg:col-start-1">
          <div {...english} className="grid gap-4 text-base leading-7">
            {blocks.map((block, index) =>
              block.kind === "heading" ? (
                <h2 key={index} id={block.id ?? undefined} className="mt-4 scroll-mt-8 text-h2">
                  {block.text}
                </h2>
              ) : (
                <p key={index} className="whitespace-pre-line">
                  {block.text}
                </p>
              ),
            )}
          </div>
          {contacts.length > 0 ? (
            <section className="grid gap-3 border-t pt-6">
              <h2 className="text-h2">{t.privacyContacts}</h2>
              <SettingDetails rows={contacts} lang={lang} />
            </section>
          ) : null}
          <section aria-labelledby="change-log" className="grid gap-3 border-t pt-6">
            <h2 id="change-log" className="text-h2">
              {t.changeLog}
            </h2>
            <ol className="grid gap-4">
              {document.changeLog.map((entry) => (
                <li key={entry.version} className="grid gap-1">
                  <p className="text-small font-medium">{t.versionDate(entry.version, formatDate(entry.publishedAt, lang))}</p>
                  <p {...english} className="text-small leading-6 text-muted-foreground">
                    {entry.changeSummary}
                  </p>
                </li>
              ))}
            </ol>
            {document.changeLogTruncated ? (
              <p className="text-small text-muted-foreground">{t.olderVersions}</p>
            ) : null}
          </section>
        </div>
      </article>
    </PageContainer>
  );
}
