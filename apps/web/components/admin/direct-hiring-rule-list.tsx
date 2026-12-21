import { Globe } from "lucide-react";
import { DeleteDirectHiringRuleDialog } from "@/components/admin/delete-direct-hiring-rule-dialog";
import { DirectHiringRuleDialog } from "@/components/admin/direct-hiring-rule-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Section } from "@/components/layout/section";
import { listDirectHiringRules } from "@/lib/dal/direct-hiring-rules";
import { getCountries } from "@/lib/dal/reference";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { directHiringRulesMessages } from "@/lib/i18n/messages/admin/direct-hiring-rules";
import type { DirectHiringRuleValue } from "@/lib/validation/direct-hiring-rules";

const ruleTones = { allowed: "success", licensed_partner_required: "warning", blocked: "danger" } as const satisfies Record<DirectHiringRuleValue, string>;

const DAY_MS = 24 * 60 * 60 * 1000;

// The direct-hiring rules with their notice, legal opinion reference and age (FR-Q5 AC10, SOP P2-34 step 6). A rule
// unchanged for the review period is flagged "Review due". The columns keep a readable width and the table scrolls in its
// region on a narrow console rather than squeezing them. The countries are named in the page's language.
export async function DirectHiringRuleList({ lang }: { lang: string }) {
  const locale = asLocale(lang);
  const [rules, countries] = await Promise.all([listDirectHiringRules(), getCountries(locale)]);
  const t = directHiringRulesMessages(lang);
  const names = new Map(countries.map(({ code, name }) => [code, name]));
  const localized = rules.map((rule) => ({
    ...rule,
    sourceName: names.get(rule.sourceCountry) ?? rule.sourceName,
    destinationName: rule.destinationCountry ? (names.get(rule.destinationCountry) ?? rule.destinationName) : null,
  }));
  const now = new Date();

  // The age of a rule in whole days since its last change, as the review of SOP P2-34 step 6 reads it.
  function ageText(updatedAt: string): string {
    const days = Math.max(0, Math.floor((now.getTime() - new Date(updatedAt).getTime()) / DAY_MS));
    return days === 0 ? t.list.changedToday : t.list.changedDaysAgo(days);
  }

  return (
    <Section id="rules" title={t.list.title} description={t.list.description}>
      <div>
        <DirectHiringRuleDialog countries={countries} />
      </div>
      {localized.length === 0 ? (
        <EmptyState icon={Globe} flat title={t.list.empty} />
      ) : (
        <ResultsTable caption={t.title} columns={t.list.columns}>
          {localized.map((rule) => (
            <tr key={rule.id}>
              <td className={`${cell} min-w-32 break-words`}>
                <span className="block font-medium">{rule.sourceName}</span>
                <span className="block text-small text-muted-foreground">{t.list.toDestination(rule.destinationName ?? t.allDestinations)}</span>
              </td>
              <td className={`${cell} min-w-36`}>
                <StatusBadge status={ruleTones[rule.rule]}>{t.rules[rule.rule]}</StatusBadge>
              </td>
              <td className={`${cell} min-w-44 break-words`}>{rule.notice}</td>
              <td className={`${cell} min-w-28 break-words`}>{rule.legalOpinionRef}</td>
              <td className={`${cell} min-w-36`}>
                <span className="block">{ageText(rule.updatedAt)}</span>
                <span className="block text-small text-muted-foreground">
                  <time dateTime={rule.updatedAt}>{formatDate(rule.updatedAt, locale)}</time>
                  {rule.updatedByName ? t.list.by(rule.updatedByName) : null}
                </span>
                {rule.reviewDue ? (
                  <StatusBadge status="warning" className="mt-1">
                    {t.list.reviewDue}
                  </StatusBadge>
                ) : null}
              </td>
              <td className={cell}>
                <div className="grid gap-2">
                  <DirectHiringRuleDialog rule={rule} />
                  <DeleteDirectHiringRuleDialog rule={rule} />
                </div>
              </td>
            </tr>
          ))}
        </ResultsTable>
      )}
    </Section>
  );
}
