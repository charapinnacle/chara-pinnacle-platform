import { Archive } from "lucide-react";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { RetentionDialog } from "@/components/admin/retention-dialog";
import { EmptyState } from "@/components/feedback/empty-state";
import { listRetentionPolicies } from "@/lib/dal/retention";
import { formatCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { retentionMessages } from "@/lib/i18n/messages/admin/retention";
import { monthsText } from "@/lib/validation/retention";

// The retention periods (FR-S3 AC10, NFR-O5): each with its period in days and months. The audit log and inactive
// candidate account periods are shown but changed by a reviewed migration only.
export async function RetentionList({ lang: page }: { lang: string }) {
  const lang = asLocale(page);
  const t = retentionMessages(lang);
  const policies = await listRetentionPolicies(lang);
  if (policies.length === 0) return <EmptyState icon={Archive} title={t.empty} />;

  return (
    <ResultsTable caption={t.caption} columns={[t.columns.data, t.columns.days, t.columns.months, t.columns.actions]}>
      {policies.map((policy) => (
        <tr key={policy.entity}>
          <td className={`${cell} break-words`}>
            <span className="block font-medium">{policy.label}</span>
            <span className="block text-small text-muted-foreground">{policy.description}</span>
          </td>
          <td className={`${cell} tabular-nums`}>{formatCount(policy.days, lang)}</td>
          <td className={`${cell} tabular-nums`}>{monthsText(policy.days, lang)}</td>
          <td className={cell}>
            {policy.editable ? <RetentionDialog policy={policy} /> : <span className="text-small text-muted-foreground">{t.migrationOnly}</span>}
          </td>
        </tr>
      ))}
    </ResultsTable>
  );
}
