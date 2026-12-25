import { History } from "lucide-react";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { historyValues } from "@/lib/admin/plan-history";
import { listPlanHistory } from "@/lib/dal/plan-editor";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";

// The changes of one plan from the audit log, newest first (FR-R2 AC11): time, administrator, field, old and new value
// and reason. A row written by a migration has no administrator.
export async function PlanHistory({ code, lang: page }: { code: string; lang: string }) {
  const lang = asLocale(page);
  const t = planPageMessages(lang);
  const rows = await listPlanHistory(code, lang);
  if (rows.length === 0) return <EmptyState icon={History} title={t.noChanges} description={t.noChangesDescription} />;
  const columns = t.historyColumns;

  return (
    <ResultsTable
      caption={t.changesOf(code)}
      columns={[columns.time, columns.administrator, columns.field, columns.oldValue, columns.newValue, columns.reason]}
    >
      {rows.map((row) => {
        const values = historyValues(row, lang);
        return (
          <tr key={row.id}>
            <td className={`${cell} whitespace-nowrap`}>
              <time dateTime={row.createdAt}>{formatDateTime(row.createdAt, lang)}</time>
            </td>
            <td className={`${cell} break-words`}>{row.actorName ?? t.migration}</td>
            <td className={`${cell} wrap-break-word`}>{row.field}</td>
            <td className={`${cell} break-words`}>{values.from}</td>
            <td className={`${cell} break-words`}>{values.to}</td>
            <td className={`${cell} break-words`}>{row.reason ?? <span className="text-muted-foreground">{t.noneRecorded}</span>}</td>
          </tr>
        );
      })}
    </ResultsTable>
  );
}
