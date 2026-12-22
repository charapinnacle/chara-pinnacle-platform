import { History } from "lucide-react";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { Section } from "@/components/layout/section";
import { listDirectHiringRuleHistory } from "@/lib/dal/direct-hiring-rules";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { directHiringRulesMessages } from "@/lib/i18n/messages/admin/direct-hiring-rules";
import type { DirectHiringRuleChange, RuleValues } from "@/lib/validation/direct-hiring-rules";

type HistoryTexts = ReturnType<typeof directHiringRulesMessages>;

// One line per change: what the rule was and became, in the words of the list. Countries are shown by their codes.
function changeText(change: DirectHiringRuleChange, t: HistoryTexts): string {
  const h = t.history;
  const pair = (values: Pick<RuleValues, "source_country" | "destination_country">) =>
    h.pair(values.source_country, values.destination_country ?? h.allDestinations);
  const { before, after } = change;
  if (change.action === "created" && after) return h.added(pair(after), t.rules[after.rule]);
  if (change.action === "deleted" && before) return h.deleted(pair(before), t.rules[before.rule]);
  if (change.action === "updated" && before && after) {
    const changed = [
      before.rule !== after.rule ? h.ruleChange(t.rules[before.rule], t.rules[after.rule]) : null,
      before.notice !== after.notice ? h.noticeChange : null,
      before.legal_opinion_ref !== after.legal_opinion_ref ? h.opinionChange(before.legal_opinion_ref, after.legal_opinion_ref) : null,
    ].filter((part) => part !== null);
    return h.changed(pair(after), changed.join(h.separator));
  }
  return h.changedARule;
}

// The latest changes of the rules from the audit log, newest first (FR-Q5 AC1, AC12; SOP control "audit trail").
export async function DirectHiringRuleHistory({ lang }: { lang: string }) {
  const changes = await listDirectHiringRuleHistory();
  const t = directHiringRulesMessages(lang);
  return (
    <Section id="changes" title={t.history.title} description={t.history.description}>
      {changes.length === 0 ? (
        <EmptyState icon={History} flat title={t.history.empty} />
      ) : (
        <ResultsTable caption={t.history.caption} columns={t.history.columns}>
          {changes.map((change) => (
            <tr key={change.id}>
              <td className={`${cell} whitespace-nowrap`}>
                <time dateTime={change.createdAt}>{formatDateTime(change.createdAt, asLocale(lang))}</time>
              </td>
              <td className={`${cell} break-words`}>{change.actorName ?? t.history.formerAdministrator}</td>
              <td className={`${cell} break-words`}>{changeText(change, t)}</td>
              <td className={`${cell} break-words`}>{change.reason ?? <span className="text-muted-foreground">{t.history.noneRecorded}</span>}</td>
            </tr>
          ))}
        </ResultsTable>
      )}
    </Section>
  );
}
