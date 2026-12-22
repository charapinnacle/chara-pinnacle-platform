import { ArrowDown, ArrowUp } from "lucide-react";
import Link from "next/link";
import { SelectApplicant } from "@/components/applicants/bulk-selection";
import { NewBadge } from "@/components/applicants/new-badge";
import { TextLink } from "@/components/forms/text-link";
import { applicationStatusLabel, formerCandidate } from "@/lib/applications/presentation";
import type { ApplicantRow } from "@/lib/dal/applicant-list";
import { formatShortDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { applicantPath, applicantsPath, jobPath } from "@/lib/routes";
import type { ApplicantListParams, ApplicantSort } from "@/lib/validation/applicant-list";

type ApplicantTableProps = { lang: Locale; slug: string; rows: ApplicantRow[]; params: ApplicantListParams; selectable: boolean };

function sortable(lang: Locale): { key: ApplicantSort; label: string; sortLabel: string; vacancyOnly?: true }[] {
  const t = applicantsMessages(lang);
  return [
    { key: "stage", label: t.stage, sortLabel: t.table.sortBy.stage },
    { key: "applied", label: t.applied, sortLabel: t.table.sortBy.applied },
    { key: "completeness", label: t.table.completeness, sortLabel: t.table.sortBy.completeness, vacancyOnly: true },
    { key: "documents", label: t.table.documents, sortLabel: t.table.sortBy.documents, vacancyOnly: true },
  ];
}

const cell = "max-sm:flex max-sm:gap-2 max-sm:before:font-medium max-sm:before:text-muted-foreground max-sm:before:content-[attr(data-label)] sm:px-3 sm:py-3";
const headCell = "text-start font-medium sm:px-3 sm:py-2";

// Each header sorts by its column: the first click ascending, the next descending; the list of all vacancies sorts by
// stage and applied date only (parseApplicantListParams). On a narrow screen the rows become cards and the headers a row
// of sort links; the explicit roles keep the table, row and cell semantics when the display of the elements changes.
export function ApplicantTable({ lang, slug, rows, params, selectable }: ApplicantTableProps) {
  const showVacancy = params.job === null;
  const t = applicantsMessages(lang);
  const newBadge = applicantsBoardMessages(lang).newBadge;

  return (
    <table role="table" className="w-full text-body max-sm:block">
      <caption className="sr-only">{t.title}</caption>
      <thead role="rowgroup" className="max-sm:block">
        <tr role="row" className="max-sm:flex max-sm:flex-wrap max-sm:gap-x-4 sm:border-b">
          {selectable ? (
            <th role="columnheader" scope="col" className={`${headCell} w-10 max-sm:sr-only`}>
              <span className="sr-only">{t.table.select}</span>
            </th>
          ) : null}
          <th role="columnheader" scope="col" className={`${headCell} max-sm:sr-only`}>
            {t.table.candidate}
          </th>
          {showVacancy ? (
            <th role="columnheader" scope="col" className={`${headCell} max-sm:sr-only`}>
              {t.table.vacancy}
            </th>
          ) : null}
          {sortable(lang).map(({ key, label, sortLabel, vacancyOnly }) => {
            if (vacancyOnly && showVacancy) {
              return (
                <th key={key} role="columnheader" scope="col" className={`${headCell} max-sm:sr-only`}>
                  {label}
                </th>
              );
            }
            const active = params.sort === key;
            const next = active && params.dir === "asc" ? "desc" : "asc";
            return (
              <th
                key={key}
                role="columnheader"
                scope="col"
                aria-sort={active ? (params.dir === "asc" ? "ascending" : "descending") : undefined}
                className={headCell}
              >
                <Link
                  href={applicantsPath(lang, slug, { ...params, sort: key, dir: next, page: 1 })}
                  aria-label={sortLabel}
                  className="inline-flex min-h-11 items-center gap-1 rounded-sm underline-offset-4 hover:underline"
                >
                  {label}
                  {active ? params.dir === "asc" ? <ArrowUp aria-hidden className="size-4" /> : <ArrowDown aria-hidden className="size-4" /> : null}
                </Link>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-sm:mt-3 max-sm:grid max-sm:gap-3">
        {rows.map((row) => (
          <tr key={row.id} role="row" className="max-sm:grid max-sm:gap-1 max-sm:rounded-xl max-sm:border max-sm:bg-card max-sm:p-4 sm:border-b">
            {selectable ? (
              <td role="cell" className={`${cell} max-sm:items-center`}>
                <SelectApplicant id={row.id} name={row.candidateName ?? formerCandidate(lang)} />
              </td>
            ) : null}
            <td role="cell" className={`${cell} wrap-anywhere max-sm:flex-wrap max-sm:items-center`}>
              <TextLink href={applicantPath(lang, slug, row.id)}>{row.candidateName ?? formerCandidate(lang)}</TextLink>{" "}
              {row.status === "applied" ? <NewBadge label={newBadge} /> : null}
            </td>
            {showVacancy ? (
              <td role="cell" data-label={t.table.vacancy} className={`${cell} wrap-anywhere`}>
                <TextLink href={jobPath(lang, slug, row.jobId)}>{row.jobTitle}</TextLink>
              </td>
            ) : null}
            <td role="cell" data-label={t.stage} className={cell}>
              {applicationStatusLabel(row.status, lang)}
            </td>
            <td role="cell" data-label={t.applied} className={cell}>
              <time dateTime={row.appliedAt}>{formatShortDate(row.appliedAt, lang)}</time>
            </td>
            <td role="cell" data-label={t.table.completenessShort} className={cell}>
              {row.completeness} %
            </td>
            <td role="cell" data-label={t.table.documents} className={cell}>
              {row.documents}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
