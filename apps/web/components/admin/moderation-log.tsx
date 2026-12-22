import { Gavel } from "lucide-react";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { listModerationActions } from "@/lib/dal/admin";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { suspensionsMessages } from "@/lib/i18n/messages/admin/suspensions";
import { adminPath } from "@/lib/routes";

type Actions = ReturnType<typeof suspensionsMessages>["actions"];

function isListed(action: string, actions: Actions): action is keyof Actions {
  return Object.hasOwn(actions, action);
}

export async function ModerationLog({ lang, after }: { lang: string; after: number | null }) {
  const page = await listModerationActions(after);
  const t = suspensionsMessages(lang);
  const locale = asLocale(lang);
  if (page.rows.length === 0) return <EmptyState icon={Gavel} title={t.empty} />;

  return (
    <div className="grid gap-4">
      <ResultsTable caption={t.caption} columns={t.columns}>
        {page.rows.map((row) => (
          <tr key={row.id}>
            <td className={cell}>{formatDateTime(row.createdAt, locale)}</td>
            <td className={cell}>{isListed(row.action, t.actions) ? t.actions[row.action] : row.action}</td>
            <td className={`${cell} break-words`}>
              <TextLink href={adminPath(lang, `${row.targetType === "organization" ? "organizations" : "users"}/${row.targetId}`)}>
                {row.targetName ?? <span dir="ltr">{row.targetId}</span>}
              </TextLink>
            </td>
            <td className={`${cell} break-words`}>{row.reasons}</td>
          </tr>
        ))}
      </ResultsTable>
      {page.next ? (
        <TextLink standalone href={`${adminPath(lang, "suspensions")}?after=${page.next}`}>
          {t.older}
        </TextLink>
      ) : null}
    </div>
  );
}
