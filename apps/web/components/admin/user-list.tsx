import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { TextLink } from "@/components/forms/text-link";
import type { ListedUser, UserListCursor } from "@/lib/dal/admin";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { usersMessages } from "@/lib/i18n/messages/admin/users";
import { adminPath } from "@/lib/routes";

export function userListCursorParam(cursor: UserListCursor): string {
  return `${cursor.created}~${cursor.id}`;
}

// Every account, newest first (admin_list_users). A candidate's name is never shown in the console (FR-F1 AC3), so an
// account is named by its display name, else its email address.
export function UserList({ lang, rows, next, first }: { lang: string; rows: ListedUser[]; next: UserListCursor | null; first: boolean }) {
  const base = adminPath(lang, "users");
  const t = usersMessages(lang);
  const locale = asLocale(lang);
  return (
    <section aria-labelledby="all-users-heading" className="grid gap-3">
      <h2 id="all-users-heading" className="text-h2">
        {t.allUsers}
      </h2>
      <p className="text-small text-muted-foreground">{t.allUsersNote}</p>
      {rows.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.noUsers}</p>
      ) : (
        <ResultsTable caption={t.allUsers} columns={t.listColumns}>
          {rows.map((user) => (
            <tr key={user.id}>
              <td className={`${cell} wrap-break-word`}>
                <TextLink href={adminPath(lang, `users/${user.id}`)}>{user.displayName ?? user.email}</TextLink>
                {user.displayName ? (
                  <span dir="ltr" className="block text-small text-muted-foreground">
                    {user.email}
                  </span>
                ) : null}
              </td>
              <td className={cell}>{user.accountKind ? t.kinds[user.accountKind] : t.notChosen}</td>
              <td className={`${cell} text-small`}>{user.organizations ?? t.none}</td>
              <td className={cell}>
                <AccountStatusBadge status={user.status} lang={lang} />
              </td>
              <td className={cell}>{formatShortDate(user.createdAt, locale)}</td>
              <td className={cell}>{user.lastSignInAt ? formatShortDate(user.lastSignInAt, locale) : t.never}</td>
            </tr>
          ))}
        </ResultsTable>
      )}
      <div className="flex flex-wrap gap-x-6">
        {first ? null : (
          <TextLink standalone href={base}>
            {t.firstPage}
          </TextLink>
        )}
        {next ? (
          <TextLink standalone href={`${base}?after=${encodeURIComponent(userListCursorParam(next))}`}>
            {t.nextPage}
          </TextLink>
        ) : null}
      </div>
    </section>
  );
}
