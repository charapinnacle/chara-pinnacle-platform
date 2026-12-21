import { Users } from "lucide-react";
import { RevokeRoleDialog } from "@/components/admin/revoke-role-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { listStaff } from "@/lib/dal/admin";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { staffMessages } from "@/lib/i18n/messages/admin/staff";
import { adminPath } from "@/lib/routes";

export async function StaffList({ lang, after }: { lang: string; after: number | null }) {
  const page = await listStaff(after);
  const t = staffMessages(lang);
  const roles = adminMessages(lang).roles;
  const locale = asLocale(lang);
  if (page.rows.length === 0) return <EmptyState icon={Users} title={t.noRoles} />;

  return (
    <div className="grid gap-4">
      <ResultsTable caption={t.caption} columns={Object.values(t.columns)}>
        {page.rows.map((row) => (
          <tr key={row.id}>
            <td className={`${cell} wrap-break-word`}>
              {row.displayName ? <span className="block font-medium">{row.displayName}</span> : null}
              <span dir="ltr">{row.email}</span>
            </td>
            <td className={cell}>{roles[row.role]}</td>
            <td className={`${cell} wrap-break-word`}>{row.grantedByEmail ? <span dir="ltr">{row.grantedByEmail}</span> : t.platformTeam}</td>
            <td className={cell}>{formatShortDate(row.grantedAt, locale)}</td>
            <td className={cell}>{row.revokedAt ? formatShortDate(row.revokedAt, locale) : t.active}</td>
            <td className={cell}>{row.mfaEnrolled ? t.enrolled : t.notEnrolled}</td>
            <td className={cell}>{row.lastSignInAt ? formatShortDate(row.lastSignInAt, locale) : t.never}</td>
            <td className={cell}>
              {row.revokedAt ? null : <RevokeRoleDialog userId={row.userId} role={row.role} roleLabel={roles[row.role]} person={row.email} />}
            </td>
          </tr>
        ))}
      </ResultsTable>
      {page.next ? (
        <TextLink standalone href={`${adminPath(lang, "staff")}?after=${page.next}`}>
          {t.olderEntries}
        </TextLink>
      ) : null}
      {after ? (
        <TextLink standalone href={adminPath(lang, "staff")}>
          {t.newestEntries}
        </TextLink>
      ) : null}
    </div>
  );
}
