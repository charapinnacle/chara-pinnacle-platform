import { cell, ResultsTable } from "@/components/admin/results-table";
import { dayLabel } from "@/lib/admin/network-statistics";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import { applicationCounts } from "@/lib/dal/admin";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { statisticsMessages } from "@/lib/i18n/messages/admin/statistics";

export async function StageCounts({ lang, from, to }: { lang: Locale; from: string; to: string }) {
  const counts = await applicationCounts(from, to);
  const total = counts.reduce((sum, row) => sum + row.count, 0);
  const t = statisticsMessages(lang).stages;

  return (
    <ResultsTable caption={t.caption(dayLabel(from, lang), dayLabel(to, lang))} columns={[t.stage, t.applications]}>
      {counts.map((row) => (
        <tr key={row.status}>
          <td className={cell}>{applicationStatusLabel(row.status, lang)}</td>
          <td className={cell}>{formatCount(row.count, lang)}</td>
        </tr>
      ))}
      <tr className="font-medium">
        <td className={cell}>{t.allStages}</td>
        <td className={cell}>{formatCount(total, lang)}</td>
      </tr>
    </ResultsTable>
  );
}
