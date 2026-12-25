"use client";

import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { ResultsPanel } from "@/components/admin/results-panel";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { SearchBox } from "@/components/admin/search-box";
import { usePagedSearch } from "@/components/admin/use-paged-search";
import { TextLink } from "@/components/forms/text-link";
import { searchUsersAction } from "@/lib/actions/admin-search";
import type { UserRow } from "@/lib/dal/admin";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { usersMessages } from "@/lib/i18n/messages/admin/users";
import { adminPath } from "@/lib/routes";
import type { NameCursor } from "@/lib/validation/admin";

// browse is what the page shows before a search (the list of all users); a search replaces it with its results.
export function UserSearch({ lang, browse }: { lang: string; browse?: React.ReactNode }) {
  const { state, page, search, next, previous, retry } = usePagedSearch<string, UserRow, NonNullable<NameCursor>>(searchUsersAction);
  const t = usersMessages(lang);
  const locale = asLocale(lang);

  return (
    <div className="grid gap-page">
      <SearchBox
        label={t.searchLabel}
        description={t.searchHint}
        busy={state.status === "loading"}
        onSearch={search}
      />
      {state.status === "idle" ? browse : null}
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
          {state.rows.map((user) => (
            <tr key={user.id}>
              <td className={cell}>
                <TextLink href={adminPath(lang, `users/${user.id}`)} className="break-words">
                  {user.displayName ?? user.email}
                </TextLink>
              </td>
              <td className={`${cell} wrap-break-word`}>
                <span dir="ltr">{user.email}</span>
              </td>
              <td className={cell}>{user.accountKind ? t.kinds[user.accountKind] : t.notChosen}</td>
              <td className={cell}>
                <AccountStatusBadge status={user.status} lang={lang} />
              </td>
              <td className={cell}>{formatShortDate(user.createdAt, locale)}</td>
            </tr>
          ))}
        </ResultsTable>
      </ResultsPanel>
    </div>
  );
}
