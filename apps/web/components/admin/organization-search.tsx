"use client";

import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { ResultsPanel } from "@/components/admin/results-panel";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { SearchBox } from "@/components/admin/search-box";
import { usePagedSearch } from "@/components/admin/use-paged-search";
import { TextLink } from "@/components/forms/text-link";
import { searchOrganizationsAction } from "@/lib/actions/admin-search";
import type { OrganizationRow } from "@/lib/dal/admin";
import { organizationsMessages } from "@/lib/i18n/messages/admin/organizations";
import { adminPath } from "@/lib/routes";
import type { NameCursor } from "@/lib/validation/admin";

export function OrganizationSearch({ lang }: { lang: string }) {
  const { state, page, search, next, previous, retry } = usePagedSearch<string, OrganizationRow, NonNullable<NameCursor>>(
    searchOrganizationsAction,
  );
  const t = organizationsMessages(lang);

  return (
    <div className="grid gap-page">
      <SearchBox
        label={t.searchLabel}
        description={t.searchHint}
        busy={state.status === "loading"}
        onSearch={search}
      />
      <ResultsPanel
        lang={lang}
        status={state.status}
        empty={t.noneFound}
        failure={t.loadFailed}
        hasRows={state.rows.length > 0}
        page={page}
        hasNext={state.next !== null}
        onNext={next}
        onPrevious={previous}
        onRetry={retry}
      >
        <ResultsTable caption={t.resultsCaption} columns={t.resultColumns}>
          {state.rows.map((organization) => (
            <tr key={organization.id}>
              <td className={cell}>
                <TextLink href={adminPath(lang, `organizations/${organization.id}`)} className="break-words">
                  {organization.displayName}
                </TextLink>
              </td>
              <td className={`${cell} break-words`}>{organization.legalName}</td>
              <td className={`${cell} wrap-break-word`}>
                <span dir="ltr">{organization.slug}</span>
              </td>
              <td className={cell}>
                <AccountStatusBadge status={organization.status} lang={lang} />
              </td>
            </tr>
          ))}
        </ResultsTable>
      </ResultsPanel>
    </div>
  );
}
