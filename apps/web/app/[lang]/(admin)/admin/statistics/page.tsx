import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { NetworkStatistics } from "@/components/admin/network-statistics";
import { PartnerSearchCounts } from "@/components/admin/partner-search-counts";
import { StageCounts } from "@/components/admin/stage-counts";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { DatePicker } from "@/components/forms/date-picker";
import { Notice } from "@/components/forms/notice";
import { FormButton } from "@/components/forms/form-button";
import { Label } from "@/components/ui/label";
import { networkStatisticsAction } from "@/lib/actions/admin-statistics";
import type { PartnerSearchKind } from "@/lib/dal/admin";
import { isReleased } from "@/lib/dal/release";
import { requirePlatformRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { statisticsMessages } from "@/lib/i18n/messages/admin/statistics";
import { lastSixMonths, lastThirtyDays, rangeSchema } from "@/lib/validation/admin";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/statistics">): Promise<Metadata> {
  const { lang } = await params;
  return { title: statisticsMessages(lang).title, robots: { index: false } };
}

// The first answer of the partner network section is read on the server, with the default range of six months by month.
async function PartnerNetwork() {
  const defaults = { ...lastSixMonths(), period: "month" as const };
  return <NetworkStatistics defaults={defaults} initial={await networkStatisticsAction(defaults)} />;
}

function value(raw: string | string[] | undefined, fallback: string): string {
  return typeof raw === "string" ? raw : fallback;
}

export default async function StatisticsPage({ params, searchParams }: PageProps<"/[lang]/admin/statistics">) {
  const [{ lang: raw }, query] = await Promise.all([params, searchParams]);
  const lang = asLocale(raw);
  await requirePlatformRole(lang, ["admin"]);
  const t = statisticsMessages(lang);
  const initial = lastThirtyDays();
  const from = value(query.from, initial.from);
  const to = value(query.to, initial.to);
  const range = rangeSchema(lang).safeParse({ from, to });
  const [partnerNetwork, jobOrders] = await Promise.all([isReleased("release_partner_directories"), isReleased("release_job_orders")]);
  const searchKinds: PartnerSearchKind[] = ["recruitment", "staffing", "available_workforce", ...(jobOrders ? ["employers" as const] : [])];

  return (
    <div className="grid max-w-3xl gap-page">
      <PageHeader title={t.title}>
        <p className="text-body text-muted-foreground">{partnerNetwork ? t.introWithPartners : t.intro}</p>
      </PageHeader>
      <form method="get" className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <div className="grid gap-2">
          <Label htmlFor="stats-from">{t.from}</Label>
          <DatePicker id="stats-from" name="from" defaultValue={from} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="stats-to">{t.to}</Label>
          <DatePicker id="stats-to" name="to" defaultValue={to} />
        </div>
        <FormButton type="submit" className="w-full sm:w-auto">
          {t.show}
        </FormButton>
      </form>
      {range.success ? (
        <Suspense key={`${from}/${to}`} fallback={<LoadingSkeleton rows={4} />}>
          <StageCounts lang={lang} from={range.data.from} to={range.data.to} />
        </Suspense>
      ) : (
        <Notice tone="error" role="alert">
          {range.error.issues[0].message}
        </Notice>
      )}
      {range.success && partnerNetwork ? (
        <section aria-labelledby="partner-searches-heading" className="grid gap-4">
          <h2 id="partner-searches-heading" className="text-h2">
            {t.partnerSearches}
          </h2>
          {searchKinds.map((kind) => (
            <Suspense key={`${kind}/${from}/${to}`} fallback={<LoadingSkeleton rows={3} />}>
              <PartnerSearchCounts lang={lang} kind={kind} from={range.data.from} to={range.data.to} />
            </Suspense>
          ))}
        </section>
      ) : null}
      {partnerNetwork ? (
        <section aria-labelledby="partner-network-heading" className="grid gap-4">
          <h2 id="partner-network-heading" className="text-h2">
            {t.partnerNetwork}
          </h2>
          <p className="text-body text-muted-foreground">{t.partnerNetworkIntro}</p>
          <Suspense fallback={<LoadingSkeleton rows={6} />}>
            <PartnerNetwork />
          </Suspense>
        </section>
      ) : null}
    </div>
  );
}
