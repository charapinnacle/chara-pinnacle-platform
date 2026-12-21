import type { Metadata } from "next";
import { LegalExportButton } from "@/components/admin/legal-export-button";
import { LegalForm } from "@/components/admin/legal-form";
import { PageHeader } from "@/components/layout/page-header";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { FormButton } from "@/components/forms/form-button";
import { NativeSelect } from "@/components/forms/native-select";
import { TextLink } from "@/components/forms/text-link";
import { Section } from "@/components/layout/section";
import { acceptanceLine, inLegalDocumentGroup, legalDocumentGroup, legalDocumentGroups, type LegalDocumentGroup } from "@/lib/admin/legal-acceptance";
import { listLegalAcceptance, listLegalDocuments } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { legalAdminMessages } from "@/lib/i18n/messages/admin/legal";
import { rich } from "@/lib/i18n/rich";
import { adminPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/legal">): Promise<Metadata> {
  const { lang } = await params;
  return { title: legalAdminMessages(lang).title, robots: { index: false } };
}

function GroupFilter({ lang, group }: { lang: string; group: LegalDocumentGroup }) {
  const t = legalAdminMessages(lang);
  return (
    <form action={adminPath(lang, "legal")} method="get" role="search" aria-label={t.filter} className="flex flex-wrap items-end gap-3">
      <div className="grid gap-2 sm:w-64">
        <label htmlFor="legal-group-filter" className="text-small leading-snug font-medium">
          {t.documents}
        </label>
        <NativeSelect id="legal-group-filter" name="group" defaultValue={group}>
          {legalDocumentGroups.map((value) => (
            <option key={value} value={value}>
              {t.groups[value]}
            </option>
          ))}
        </NativeSelect>
      </div>
      <FormButton type="submit" variant="secondary" className="w-auto">
        {t.applyFilter}
      </FormButton>
    </form>
  );
}

// The titles and texts of the documents are in English (data); the words of the console around them are translated.
export default async function LegalPage({ params, searchParams }: PageProps<"/[lang]/admin/legal">) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["admin"]);
  const t = legalAdminMessages(lang);
  const [all, acceptance] = await Promise.all([listLegalDocuments(), listLegalAcceptance()]);
  const group = legalDocumentGroup(query.group);
  const documents = all.filter((document) => inLegalDocumentGroup(document.slug, group));
  const chosen = typeof query.slug === "string" ? all.find((document) => document.slug === query.slug) : undefined;

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title} />
      <Section id="current" title={t.currentTitle} description={t.currentDescription}>
        <GroupFilter lang={lang} group={group} />
        <ResultsTable caption={t.caption} columns={t.columns}>
          {documents.map((document) => (
            <tr key={document.slug}>
              <td className={`${cell} break-words`}>
                <span dir="ltr">{document.slug}</span>
              </td>
              <td lang="en" className={`${cell} break-words`}>
                {document.title}
              </td>
              <td className={cell}>{document.version}</td>
              <td className={cell}>{document.isDraft ? t.draft : t.approved}</td>
              <td className={`${cell} whitespace-nowrap`}>{formatShortDate(document.publishedAt, asLocale(lang))}</td>
              <td className={cell}>
                {acceptance.get(document.slug)?.map((row) => (
                  <span key={row.audience} className="block whitespace-nowrap">
                    {acceptanceLine(row, lang)}
                  </span>
                )) ?? <span className="text-muted-foreground">{t.notInSignUp}</span>}
              </td>
              <td className={cell}>
                <TextLink href={`${adminPath(lang, "legal")}?slug=${document.slug}#publish`}>
                  {rich(t.publish(document.slug), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
                </TextLink>
              </td>
            </tr>
          ))}
        </ResultsTable>
        <div>
          <LegalExportButton href={`${adminPath(lang, "legal")}/export`} />
        </div>
      </Section>
      <Section id="publish" title={t.publishTitle} description={t.publishDescription}>
        <LegalForm key={chosen?.slug ?? "new"} slug={chosen?.slug ?? ""} title={chosen?.title ?? ""} />
      </Section>
    </div>
  );
}
