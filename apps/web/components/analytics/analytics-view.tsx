import { TabLinks } from "@/components/layout/tab-links";
import { ChartColumn } from "lucide-react";
import { ExportButton } from "@/components/applicants/export-button";
import { StageBar } from "@/components/dashboard/stage-bar";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import {
  analyticsFileName,
  analyticsPeriods,
  fewerThanText,
  hasDimension,
  metricLabel,
  type AnalyticsFigure,
  type AnalyticsMetric,
  type AnalyticsPeriod,
  type BreakdownRow,
} from "@/lib/analytics/presentation";
import type { OrganizationType } from "@/lib/billing/limits";
import { formatCount, formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { insightsAnalyticsMessages } from "@/lib/i18n/messages/company/insights-analytics";
import { analyticsExportPath, analyticsPath, billingPath, organizationProfilePath, workforceProfilePath } from "@/lib/routes";
import type { MemberRole } from "@/lib/validation/team";

export type AnalyticsViewProps = {
  lang: Locale;
  organization: { slug: string; type: OrganizationType; role: MemberRole };
  level: 0 | 1 | 2 | 3;
  hasFigures: boolean;
  fewerThan: number;
  period: AnalyticsPeriod;
  // The totals of the shown metrics, and the breakdowns when the plan includes them.
  totals: AnalyticsFigure[];
  byCountry: BreakdownRow[] | null;
  byOccupation: BreakdownRow[] | null;
};

// The analytics of an organisation at the level of its plan (FR-R6 AC8, AC12): totals, breakdowns by country and by
// occupation, and the CSV download of Enterprise. Counts only; a hidden count reads "fewer than 5".
export function AnalyticsView(props: AnalyticsViewProps) {
  const { lang, organization, level, hasFigures } = props;
  const t = insightsAnalyticsMessages(lang);
  const manager = organization.role !== "member";
  const partner = organization.type !== "employer";
  const side = partner ? "partner" : "employer";
  const compare = manager ? (
    <TextLink standalone href={billingPath(lang, organization.slug)}>
      {t.comparePlans}
    </TextLink>
  ) : null;

  if (level === 0) {
    return (
      <EmptyState icon={ChartColumn} title={t.notInPlan.title} description={t.notInPlan[side]}>
        {compare ?? <p className="text-small text-muted-foreground">{t.notInPlan.ownerCanChange}</p>}
      </EmptyState>
    );
  }

  if (!hasFigures) {
    return (
      <EmptyState icon={ChartColumn} title={t.noActivity.title} description={t.noActivity[side]}>
        <TextLink
          standalone
          href={partner ? workforceProfilePath(lang, organization.slug) : organizationProfilePath(lang, organization.slug)}
        >
          {t.noActivity.updateProfile}
        </TextLink>
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PeriodControl lang={lang} slug={organization.slug} period={props.period} />
        {level === 3 ? (
          <ExportButton
            action={analyticsExportPath(lang, organization.slug)}
            fields={{ period: props.period }}
            disabled={false}
            hint={null}
            label={t.downloadCsv}
            fileName={analyticsFileName(organization.slug, props.period)}
          />
        ) : null}
      </div>
      <Totals {...props} />
      {level === 1 ? (
        <Notice tone="info" role="status" className="grid gap-1">
          <p>{t.breakdownsInProfessional}</p>
          {compare}
        </Notice>
      ) : (
        <>
          <Breakdown
            id="by-country"
            dimension="country"
            title={t.byCountry.title}
            description={t.byCountry[side]}
            rowHeader={t.byCountry.rowHeader}
            rows={props.byCountry ?? []}
            {...props}
          />
          <Breakdown
            id="by-occupation"
            dimension="occupation"
            title={t.byOccupation.title}
            description={t.byOccupation.description}
            rowHeader={t.byOccupation.rowHeader}
            rows={props.byOccupation ?? []}
            {...props}
          />
        </>
      )}
      <p className="text-small text-muted-foreground">
        {partner ? `${t.profileViewNote} ` : null}
        {t.thresholdNote(props.fewerThan, fewerThanText(props.fewerThan, lang))}
      </p>
    </div>
  );
}

function PeriodControl({ lang, slug, period }: { lang: Locale; slug: string; period: AnalyticsPeriod }) {
  const t = insightsAnalyticsMessages(lang);
  return (
    <TabLinks
      label={t.periodLabel}
      items={analyticsPeriods.map((option) => ({
        key: option,
        href: analyticsPath(lang, slug, option),
        label: t.periods[option],
        current: option === period,
      }))}
    />
  );
}

function countText(value: number | null | undefined, fewerThan: number, lang: Locale): string {
  return value === null || value === undefined ? fewerThanText(fewerThan, lang) : formatCount(value, lang);
}

function Totals({ lang, organization, totals, fewerThan }: AnalyticsViewProps) {
  const t = insightsAnalyticsMessages(lang);
  const max = Math.max(0, ...totals.map((figure) => figure.value ?? 0));
  const first = totals[0];
  return (
    <Card as="section" aria-labelledby="totals-heading" padding="lg" elevated className="content-start gap-4">
      <div className="grid gap-0.5">
        <h2 id="totals-heading" className="text-h2">
          {t.totals}
        </h2>
        {first ? (
          <p className="text-small text-muted-foreground">
            {t.periodRange(formatDate(first.periodStart, lang), formatDate(first.periodEnd, lang))}
          </p>
        ) : null}
      </div>
      <table aria-labelledby="totals-heading" className="w-full text-body">
        <thead>
          <tr className="border-b text-small text-muted-foreground">
            <th scope="col" className="py-2 text-start font-medium">
              {t.metric}
            </th>
            <th scope="col" className="py-2 text-end font-medium">
              {t.count}
            </th>
          </tr>
        </thead>
        <tbody>
          {totals.map((figure) => (
            <tr key={figure.metric} className="border-b last:border-b-0">
              <th scope="row" className="py-2.5 text-start font-normal">
                {metricLabel(organization.type, figure.metric, lang)}
              </th>
              <td className="py-2.5">
                <span className="flex items-center justify-end gap-4">
                  {figure.value === null ? null : <StageBar value={figure.value} max={max} />}
                  <span className="text-end whitespace-nowrap tabular-nums">{countText(figure.value, fewerThan, lang)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

type BreakdownProps = AnalyticsViewProps & {
  id: string;
  dimension: "country" | "occupation";
  title: string;
  description: string;
  rowHeader: string;
  rows: BreakdownRow[];
};

function Breakdown({ id, dimension, title, description, rowHeader, rows, lang, totals, organization, fewerThan }: BreakdownProps) {
  const metrics: AnalyticsMetric[] = totals.map((figure) => figure.metric).filter((metric) => hasDimension(metric, dimension));
  return (
    <Card as="section" padding="lg" elevated className="content-start gap-4">
      <div className="grid gap-0.5">
        <h2 id={`${id}-heading`} className="text-h2">
          {title}
        </h2>
        <p className="text-small text-muted-foreground">{description}</p>
      </div>
      {rows.length === 0 ? (
        <p className="text-body text-muted-foreground">{insightsAnalyticsMessages(lang).nothingToBreakDown}</p>
      ) : (
        <div className="relative overflow-x-auto rounded-lg border" role="region" aria-labelledby={`${id}-heading`} tabIndex={0}>
          <table className="w-full border-collapse text-body">
            <thead>
              <tr className="text-small text-muted-foreground">
                <th scope="col" className="sticky start-0 z-10 border-b bg-card p-3 text-start font-medium">
                  {rowHeader}
                </th>
                {metrics.map((metric) => (
                  <th key={metric} scope="col" className="min-w-32 border-b p-3 text-end font-medium">
                    {metricLabel(organization.type, metric, lang)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.code}>
                  <th scope="row" className="sticky start-0 z-10 border-b bg-card p-3 text-start font-normal">
                    {row.label}
                  </th>
                  {metrics.map((metric) => (
                    <td key={metric} className="border-b p-3 text-end whitespace-nowrap tabular-nums">
                      {countText(row.cells[metric], fewerThan, lang)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
