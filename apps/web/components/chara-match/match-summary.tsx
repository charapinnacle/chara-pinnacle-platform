import { Notice } from "@/components/forms/notice";
import { Card } from "@/components/layout/card";
import { LinkButton } from "@/components/layout/link-button";
import { matchingWorkersText, matchViewOf, partnersText, type MatchKind, type MatchSummary } from "@/lib/chara-match/presentation";
import type { Locale } from "@/lib/i18n/locale";
import { insightsMatchMessages } from "@/lib/i18n/messages/company/insights-match";
import { charaMatchPath } from "@/lib/routes";

type MatchSummaryProps = {
  lang: Locale;
  slug: string;
  runId: string;
  summary: MatchSummary;
  // The names of the countries in the page's language, by code; the run stored the source countries with English names.
  countries: Record<string, string>;
  // The kind View matches opens: the first with matches.
  firstKind: MatchKind;
};

// "Potential workforce network" (brief section 7): the counts of one run, the workforce the partners list as a range and
// the countries it comes from, then the way to the matches. Counts only; nothing here names a worker.
export function MatchSummaryPanel({ lang, slug, runId, summary, countries, firstKind }: MatchSummaryProps) {
  const t = insightsMatchMessages(lang);
  const sources = summary.sourceCountries.map(({ code, name }) => countries[code] ?? name).join(", ");
  return (
    <Card as="section" padding="lg" className="gap-4" aria-labelledby="match-summary-heading">
      <h2 id="match-summary-heading" className="text-h2">
        {t.networkTitle}
      </h2>
      <ul className="grid gap-2 text-body" data-testid="match-summary">
        <li>{matchingWorkersText(summary, lang)}</li>
        <li>{partnersText(summary.recruitmentPartners, "recruitment", lang)}</li>
        <li>{partnersText(summary.staffingPartners, "staffing", lang)}</li>
        <li>{summary.availableWorkforce === "0" ? t.noWorkforce : t.workforceListed(summary.availableWorkforce)}</li>
        <li>{sources ? t.sourceCountries(sources) : t.noSourceCountries}</li>
      </ul>
      <div>
        <LinkButton href={charaMatchPath(lang, slug, new URLSearchParams({ run: runId, view: matchViewOf[firstKind] }).toString())} size="default">
          {t.viewMatches}
        </LinkButton>
      </div>
      <Notice tone="info">{t.disclaimer}</Notice>
    </Card>
  );
}
