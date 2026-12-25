import { EmptyState } from "@/components/feedback/empty-state";
import { WorkerCard, type CardNames } from "@/components/find-workers/worker-card";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { TabLinks } from "@/components/layout/tab-links";
import {
  matchKinds,
  matchViewOf,
  pointsText,
  reasonText,
  type MatchKind,
  type MatchNames,
  type MatchReason,
  type MatchSummary,
} from "@/lib/chara-match/presentation";
import { listMatches, type PartnerMatch, type WorkerMatch } from "@/lib/dal/chara-match";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { insightsMatchMessages } from "@/lib/i18n/messages/company/insights-match";
import { insightsMatchFormMessages } from "@/lib/i18n/messages/company/insights-match-form";
import { findWorkersMessages } from "@/lib/i18n/messages/network/find-workers";
import { charaMatchPath, partnerProfilePath } from "@/lib/routes";

type MatchResultsProps = {
  lang: Locale;
  slug: string;
  runId: string;
  kind: MatchKind;
  cursor: string | undefined;
  summary: MatchSummary;
  names: CardNames & MatchNames;
  // Find Workers is released: the worker matches are shown as its cards; until then only their count.
  findWorkers: boolean;
};

function countOf(kind: MatchKind, summary: MatchSummary, lang: Locale): string {
  if (kind === "recruitment_partner") return formatCount(summary.recruitmentPartners, lang);
  if (kind === "staffing_partner") return formatCount(summary.staffingPartners, lang);
  return summary.matchingWorkers === null ? `<${formatCount(summary.workersFewerThan ?? 5, lang)}` : formatCount(summary.matchingWorkers, lang);
}

type WhyThisMatchProps = { lang: Locale; reasons: MatchReason[]; kind: MatchKind; names: MatchNames; id: string };

export function WhyThisMatch({ lang, reasons, kind, names, id }: WhyThisMatchProps) {
  return (
    <div className="grid gap-1">
      <h4 id={id} className="text-body font-medium">
        {insightsMatchMessages(lang).whyThisMatch}
      </h4>
      <ul aria-labelledby={id} className="grid gap-0.5 text-body">
        {reasons.map((reason) => (
          <li key={reason.rule} className="flex flex-wrap justify-between gap-x-4">
            <span>{reasonText(reason, kind, names, lang)}</span>
            <span className="text-muted-foreground">{pointsText(reason.points, lang)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PartnerResult({ lang, match, kind, names }: { lang: Locale; match: PartnerMatch; kind: MatchKind; names: MatchNames }) {
  const types = formsMessages(lang).organizationTypes;
  return (
    <Card as="li" padding="lg" className="gap-4">
      <div className="grid gap-1">
        <h3 className="text-h3">
          <TextLink href={partnerProfilePath(lang, match.slug)}>{match.displayName}</TextLink>
        </h3>
        <p className="text-small text-muted-foreground">
          {match.recruitmentCompany ? types.recruitment_company : types.staffing_company} · {insightsMatchMessages(lang).score(match.score)}
        </p>
      </div>
      <WhyThisMatch lang={lang} reasons={match.reasons} kind={kind} names={names} id={`why-${kind}-${match.id}`} />
    </Card>
  );
}

function WorkerResult({ lang, match, names }: { lang: Locale; match: WorkerMatch; names: CardNames & MatchNames }) {
  return (
    <li className="grid gap-3">
      <WorkerCard card={match.card} names={names} lang={lang} />
      <div className="grid gap-3 px-1">
        <p className="text-small text-muted-foreground">{insightsMatchMessages(lang).score(match.score)}</p>
        {match.directContact !== "allowed" ? (
          <Notice tone="info">
            <p className="font-semibold">{findWorkersMessages(lang).directContact[match.directContact]}</p>
            <p>{match.notice}</p>
          </Notice>
        ) : null}
        <WhyThisMatch lang={lang} reasons={match.reasons} kind="worker" names={names} id={`why-worker-${match.id}`} />
      </div>
    </li>
  );
}

// View matches (brief section 7): one tab per kind with the count of the run, then the matches of the tab best first, each
// with why it matched. Partners link to their public profile; nothing else can be done from here.
export async function MatchResults({ lang, slug, runId, kind, cursor, summary, names, findWorkers }: MatchResultsProps) {
  const t = insightsMatchMessages(lang);
  const href = (view: MatchKind, after?: string) =>
    charaMatchPath(lang, slug, new URLSearchParams({ run: runId, view: matchViewOf[view], ...(after ? { cursor: after } : {}) }).toString());
  const tabs = (
    <TabLinks
      label={t.matches}
      items={matchKinds.map((item) => ({
        key: item,
        href: href(item),
        label: `${t.kindLabels[item]} (${countOf(item, summary, lang)})`,
        current: item === kind,
      }))}
    />
  );

  if (kind === "worker" && !findWorkers) {
    return (
      <section aria-labelledby="matches-heading" className="grid gap-4">
        <h2 id="matches-heading" className="text-h2">
          {t.matches}
        </h2>
        {tabs}
        <Notice tone="info" role="status">
          {t.workersLater}
        </Notice>
      </section>
    );
  }

  const page = await listMatches(runId, kind, cursor);
  return (
    <section aria-labelledby="matches-heading" className="grid gap-4">
      <h2 id="matches-heading" className="text-h2">
        {t.matches}
      </h2>
      {tabs}
      <p className="text-small text-muted-foreground">{t.disclaimer}</p>
      {page.state === "rate_limited" ? (
        <Notice tone="warning" role="alert">
          <p className="font-semibold">{insightsMatchFormMessages(lang).tooManySearches}</p>
        </Notice>
      ) : page.state === "unavailable" ? (
        <Notice tone="info" role="status">
          {t.unavailable}
        </Notice>
      ) : page.matches.length === 0 ? (
        <EmptyState title={t.noMatches[kind]} description={t.tryAnother} />
      ) : (
        <ul aria-label={t.kindLabels[kind]} className="animate-stagger grid gap-6">
          {page.matches.map((match) =>
            match.kind === "worker" ? (
              <WorkerResult key={match.id} lang={lang} match={match} names={names} />
            ) : (
              <PartnerResult key={match.id} lang={lang} match={match} kind={kind} names={names} />
            ),
          )}
        </ul>
      )}
      {page.state === "found" ? (
        <div className="flex flex-wrap items-center gap-x-6">
          {page.nextCursor ? (
            <TextLink standalone href={href(kind, page.nextCursor)}>
              {t.showMore}
            </TextLink>
          ) : null}
          {cursor ? (
            <TextLink standalone href={href(kind)}>
              {t.backToFirst}
            </TextLink>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
