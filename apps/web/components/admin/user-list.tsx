import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { TextLink } from "@/components/forms/text-link";
import type { ListedUser, UserListCursor } from "@/lib/dal/admin";
import { formatShortDate } from "@/lib/i18n/format";
import { adminPath } from "@/lib/routes";

const kindLabels = { worker: "Worker", company: "Company" } as const;

export function userListCursorParam(cursor: UserListCursor): string {
  return `${cursor.created}~${cursor.id}`;
}

// Every account, newest first (admin_list_users). A candidate's name is never shown in the console (FR-F1 AC3), so an
// account is named by its display name, else its email address.
export function UserList({ lang, rows, next, first }: { lang: string; rows: ListedUser[]; next: UserListCursor | null; first: boolean }) {
  const base = adminPath(lang, "users");
  return (
    <section aria-labelledby="all-users-heading" className="grid gap-3">
      <h2 id="all-users-heading" className="text-h2">
        All users
      </h2>
      <p className="text-small text-muted-foreground">Newest first. Workers are shown by email: their names stay private.</p>
      {rows.length === 0 ? (
        <p className="text-body text-muted-foreground">No users yet.</p>
      ) : (
        <ResultsTable caption="All users" columns={["Account", "Type", "Companies", "Status", "Joined", "Last sign-in"]}>
          {rows.map((user) => (
            <tr key={user.id}>
              <td className={`${cell} wrap-break-word`}>
                <TextLink href={adminPath(lang, `users/${user.id}`)}>{user.displayName ?? user.email}</TextLink>
                {user.displayName ? <span className="block text-small text-muted-foreground">{user.email}</span> : null}
              </td>
              <td className={cell}>{user.accountKind ? kindLabels[user.accountKind] : "Not chosen"}</td>
              <td className={`${cell} text-small`}>{user.organizations ?? "None"}</td>
              <td className={cell}>
                <AccountStatusBadge status={user.status} />
              </td>
              <td className={cell}>{formatShortDate(user.createdAt)}</td>
              <td className={cell}>{user.lastSignInAt ? formatShortDate(user.lastSignInAt) : "Never"}</td>
            </tr>
          ))}
        </ResultsTable>
      )}
      <div className="flex flex-wrap gap-x-6">
        {first ? null : (
          <TextLink standalone href={base}>
            First page
          </TextLink>
        )}
        {next ? (
          <TextLink standalone href={`${base}?after=${encodeURIComponent(userListCursorParam(next))}`}>
            Next page
          </TextLink>
        ) : null}
      </div>
    </section>
  );
}
