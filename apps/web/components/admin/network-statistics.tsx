"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { useNetworkStatistics } from "@/components/admin/use-network-statistics";
import { LoadError } from "@/components/feedback/load-error";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import type { NetworkStatisticsAnswer } from "@/lib/actions/admin-statistics";
import {
  baseText,
  countedRange,
  countText,
  dayLabel,
  figureLabel,
  figureText,
  hasNoActivity,
  metricRows,
  periodLabel,
  shownMetricGroups,
  type NetworkFigure,
} from "@/lib/admin/network-statistics";
import type { Locale } from "@/lib/i18n/locale";
import { networkStatisticsMessages } from "@/lib/i18n/messages/admin/network-statistics";
import { useLang } from "@/lib/i18n/use-lang";
import { networkPeriods, networkStatisticsSchema, type NetworkStatisticsForm, type NetworkStatisticsQuery } from "@/lib/validation/admin";

const rowHead = `${cell} text-start font-normal`;

function FiguresTable({ lang, caption, figures, minCount }: { lang: Locale; caption: string; figures: NetworkFigure[]; minCount: number }) {
  const rows = figures.flatMap((figure) => {
    const label = figureLabel(figure, lang);
    return label ? [{ figure, label }] : [];
  });
  return (
    <ResultsTable caption={caption} columns={Object.values(networkStatisticsMessages(lang).figureColumns)}>
      {rows.map(({ figure, label }) => (
        <tr key={figure.metric}>
          <th scope="row" className={rowHead}>
            {label}
          </th>
          <td className={cell}>{figureText(figure, minCount, lang)}</td>
          <td className={cell}>{baseText(figure.base, lang)}</td>
        </tr>
      ))}
    </ResultsTable>
  );
}

// The Partner network section of the statistics page (FR-S2 AC7, AC9): counts per period with the change from the
// period before, and the key figures of the range and of now. Values below the threshold read "fewer than" it; no
// organisation, person or content is ever shown.
export function NetworkStatistics({ defaults, initial }: { defaults: NetworkStatisticsQuery; initial: NetworkStatisticsAnswer }) {
  const lang = useLang();
  const t = networkStatisticsMessages(lang);
  const periodOptions = networkPeriods.map((period) => ({ value: period, label: t.periods[period] }));
  const { state, load } = useNetworkStatistics(defaults, initial);
  const { control, handleSubmit } = useForm<NetworkStatisticsForm, unknown, NetworkStatisticsQuery>({
    resolver: zodResolver(networkStatisticsSchema(lang)),
    defaultValues: defaults,
  });

  const { query, statistics } = state;
  const counted = statistics ? countedRange(statistics.counts, query.period) : null;
  const day = (value: string) => dayLabel(value, lang);

  return (
    <div className="grid gap-page">
      <form noValidate onSubmit={handleSubmit(load)} className="grid items-start gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <InputField control={control} name="from" id="network-from" label={t.from} type="date" />
        <InputField control={control} name="to" id="network-to" label={t.to} type="date" />
        <SelectField control={control} name="period" id="network-period" label={t.period} placeholder={t.choosePeriod} options={periodOptions} />
        <FormButton type="submit" busy={state.status === "loading"} className="w-full sm:mt-7 sm:w-auto">
          {t.show}
        </FormButton>
      </form>
      <div aria-busy={state.status === "loading"} className="grid gap-page">
        {state.status === "loading" ? <LoadingSkeleton rows={6} /> : null}
        {state.status === "error" ? <LoadError title={t.loadFailed} retry={() => load(query)} /> : null}
        {state.status === "ready" && statistics ? (
          <>
            <p className="text-body text-muted-foreground">
              {[
                counted ? t.wholePeriods(day(counted.from), day(counted.to)) : null,
                statistics.statesFrom ? t.statesFrom(day(statistics.statesFrom)) : t.noStates,
              ]
                .filter(Boolean)
                .join(" ")}
            </p>
            {hasNoActivity(statistics.counts) ? (
              <Notice tone="info" role="status">
                {t.allHidden(statistics.minCount)}
              </Notice>
            ) : null}
            <section aria-labelledby="network-figures-heading" className="grid gap-4">
              <h3 id="network-figures-heading" className="text-h3">
                {t.keyFigures}
              </h3>
              <FiguresTable
                lang={lang}
                caption={t.keyFiguresRange(day(query.from), day(query.to))}
                figures={statistics.figures.filter((figure) => figure.rangeFigure)}
                minCount={statistics.minCount}
              />
              <FiguresTable
                lang={lang}
                caption={t.keyFiguresNow}
                figures={statistics.figures.filter((figure) => !figure.rangeFigure)}
                minCount={statistics.minCount}
              />
            </section>
            {shownMetricGroups(statistics.counts, lang).map((group, index) => (
              <section key={group.heading} aria-labelledby={`network-group-${index}`} className="grid gap-4">
                <h3 id={`network-group-${index}`} className="text-h3">
                  {group.heading}
                </h3>
                {group.metrics.map((metric) => (
                  <div key={metric.key} className="grid gap-2">
                    <h4 className="font-medium">{metric.label}</h4>
                    <ResultsTable caption={`${group.heading}: ${metric.label}`} columns={Object.values(t.countColumns)}>
                      {metricRows(statistics.counts, metric.key, query.period, statistics.statesFrom, lang).map((row) => (
                        <tr key={row.periodStart}>
                          <th scope="row" className={rowHead}>
                            {periodLabel(row.periodStart, query.period, lang)}
                          </th>
                          <td className={cell}>{row.unknown ? "-" : countText(row.count, statistics.minCount, lang)}</td>
                          <td className={cell}>{row.trend}</td>
                        </tr>
                      ))}
                    </ResultsTable>
                  </div>
                ))}
              </section>
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
}
