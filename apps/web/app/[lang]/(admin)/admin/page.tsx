import { ShieldAlert } from "lucide-react";
import { LegalOverview } from "@/components/admin/legal-overview";
import { PlatformFigures } from "@/components/admin/platform-figures";
import { Panel } from "@/components/dashboard/panel";
import { StageTable } from "@/components/dashboard/stage-table";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { applicationCounts, listLegalDocuments } from "@/lib/dal/admin";
import { moderationCounts, platformCounts, staffCount } from "@/lib/dal/admin-overview";
import { isReleased } from "@/lib/dal/release";
import { requirePlatformRole } from "@/lib/dal/session";
import { stageTotals, sumOf } from "@/lib/dashboard/stage-counts";
import { formatCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { adminDashboardMessages } from "@/lib/i18n/messages/admin/dashboard";
import { adminPath } from "@/lib/routes";
import { lastThirtyDays } from "@/lib/validation/admin";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  return { title: adminMessages(lang).administration, robots: { index: false } };
}

const statRow = "animate-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

// The administrator's figures: the whole platform (people, companies, jobs and workforce), who holds a staff role, what
// was applied for in the last 30 days, which legal documents are drafts. Counts only, as everything the console reads
// (FR-F1 AC3).
function AdministratorOverview({ lang, partners }: { lang: string; partners: boolean }) {
  const range = lastThirtyDays();
  const statisticsHref = `${adminPath(lang, "statistics")}?from=${range.from}&to=${range.to}`;
  const counts = applicationCounts(range.from, range.to).then((rows) => stageTotals(rows.map(({ status, count }) => ({ status, total: count }))));
  const legal = listLegalDocuments();
  const t = adminDashboardMessages(lang);
  return (
    <section aria-labelledby="administrator-heading" className="grid gap-4">
      <h2 id="administrator-heading" className="text-h2">
        {t.platformOverview}
      </h2>
      <Panel promise={platformCounts()} errorTitle={t.figuresFailed}>
        {(counts) => <PlatformFigures lang={lang} counts={counts} partners={partners} />}
      </Panel>
      <div className={statRow}>
        <Panel promise={staffCount()} errorTitle={t.staffFailed}>
          {(count) => <SummaryCard lang={asLocale(lang)} label={t.staffMembers} detail={t.staffDetail} value={count} href={adminPath(lang, "staff")} />}
        </Panel>
        <Panel promise={counts} errorTitle={t.applicationsFailed}>
          {(totals) => (
            <SummaryCard lang={asLocale(lang)} label={t.applications} hint={t.lastThirtyDays} detail={t.applicationsDetail} value={sumOf(totals)} href={statisticsHref} />
          )}
        </Panel>
        <div className="sm:col-span-2 xl:col-span-1">
          <Panel promise={legal} errorTitle={t.legalFailed}>
            {(documents) => (
              <SummaryCard
                lang={asLocale(lang)}
                label={t.legalDrafts}
                detail={t.outOf(formatCount(documents.length, asLocale(lang)))}
                value={documents.filter((document) => document.isDraft).length}
                href={adminPath(lang, "legal")}
              />
            )}
          </Panel>
        </div>
      </div>
      <div className="animate-stagger grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Panel promise={counts} errorTitle={t.stagesFailed}>
            {(totals) => (
              <StageTable lang={asLocale(lang)}
                id="admin-stages-heading"
                title={t.applicationsByStage}
                description={t.stagesDescription(range.from, range.to)}
                countLabel={t.applications}
                totals={totals}
                total={sumOf(totals)}
              />
            )}
          </Panel>
        </div>
        <div className="lg:col-span-5">
          <Panel promise={legal} errorTitle={t.legalFailed}>
            {(documents) => <LegalOverview lang={lang} documents={documents} href={adminPath(lang, "legal")} />}
          </Panel>
        </div>
      </div>
    </section>
  );
}

// What the Trust & Safety Administrator acts on: what is suspended or hidden now.
function TrustSafetyOverview({ lang }: { lang: string }) {
  const counts = moderationCounts();
  const t = adminDashboardMessages(lang);
  return (
    <section aria-labelledby="trust-safety-heading" className="grid gap-4">
      <h2 id="trust-safety-heading" className="text-h2">
        {t.trustSafety}
      </h2>
      <div className={statRow}>
        <Panel promise={counts} errorTitle={t.suspendedAccountsFailed}>
          {({ suspendedUsers }) => (
            <SummaryCard lang={asLocale(lang)} label={t.suspendedAccounts} detail={t.suspendedNow} value={suspendedUsers} href={adminPath(lang, "suspensions")} />
          )}
        </Panel>
        <Panel promise={counts} errorTitle={t.suspendedOrganizationsFailed}>
          {({ suspendedOrganizations }) => (
            <SummaryCard lang={asLocale(lang)} label={t.suspendedOrganizations} detail={t.suspendedNow} value={suspendedOrganizations} href={adminPath(lang, "suspensions")} />
          )}
        </Panel>
        <div className="sm:col-span-2 xl:col-span-1">
          <Panel promise={counts} errorTitle={t.hiddenVacanciesFailed}>
            {({ hiddenVacancies }) => (
              <SummaryCard lang={asLocale(lang)} label={t.hiddenVacancies} detail={t.hiddenNow} value={hiddenVacancies} href={adminPath(lang, "moderation")} />
            )}
          </Panel>
        </div>
      </div>
    </section>
  );
}

// The queue of recruitment and staffing companies waiting to be listed (FR-J4), for the three roles while release 2a is on.
function PartnerReviewsOverview({ lang }: { lang: string }) {
  const t = adminDashboardMessages(lang);
  return (
    <section aria-labelledby="partner-reviews-heading" className="grid gap-2">
      <h2 id="partner-reviews-heading" className="text-h2">
        {adminMessages(lang).nav.partners}
      </h2>
      <p className="text-body text-muted-foreground">{t.partnersWaiting}</p>
      <TextLink standalone href={adminPath(lang, "partners")}>
        {t.openPartners}
      </TextLink>
    </section>
  );
}

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  const { roles } = await requirePlatformRole(lang);
  const administrator = roles.includes("admin");
  const trustSafety = roles.includes("trust_safety");
  const partnerReviews = await isReleased("release_partner_directories");
  const t = adminDashboardMessages(lang);
  const { administration, roles: roleNames } = adminMessages(lang);

  return (
    <div className="grid gap-section">
      <PageHeader
        title={administration}
        description={administrator || trustSafety ? t.auditNote : undefined}
      >
        <p className="text-small text-muted-foreground">{roles.map((role) => roleNames[role]).join(", ")}</p>
      </PageHeader>
      {administrator ? <AdministratorOverview lang={lang} partners={partnerReviews} /> : null}
      {trustSafety ? <TrustSafetyOverview lang={lang} /> : null}
      {partnerReviews ? <PartnerReviewsOverview lang={lang} /> : null}
      {administrator || trustSafety || partnerReviews ? null : (
        <EmptyState icon={ShieldAlert} title={t.nothingToDo} description={t.noFunctions} />
      )}
    </div>
  );
}
