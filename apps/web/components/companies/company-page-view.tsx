import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { DetailList } from "@/components/layout/detail-list";
import { PageHeader } from "@/components/layout/page-header";
import { OrgLogo } from "@/components/organization/org-logo";
import type { CompanyJobOrder, CompanyPage, CompanyVacancy } from "@/lib/companies/page";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { companyMessages } from "@/lib/i18n/messages/public/companies";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { rich } from "@/lib/i18n/rich";
import { formatSalary, publicWebsite } from "@/lib/jobs/presentation";
import { jobOrderPath } from "@/lib/routes";
import { cn } from "@/lib/utils";

type CompanyPageViewProps = {
  lang: Locale;
  // The page with its countries and industry in the page's language (companyPageIn).
  page: CompanyPage;
  // The viewer's actions (FR-K5 AC8); the page that knows the viewer decides.
  actions?: React.ReactNode;
  // The viewer's own listed partner, whose job order pages the named job orders link to (V54).
  partnerSlug?: string | null;
  logoPath?: string | null;
};

function VacancyRow({ lang, vacancy }: { lang: Locale; vacancy: CompanyVacancy }) {
  const t = companyMessages(lang).page;
  const salary = formatSalary(vacancy, lang);
  return (
    <li className="grid gap-1 py-5">
      <h3 className="text-h3">
        <TextLink href={`/${lang}/jobs/${vacancy.id}`} className="break-words">
          {vacancy.title}
        </TextLink>
      </h3>
      <p className="text-body break-words text-muted-foreground">
        {t.place(vacancy.city, vacancy.country)} · {jobFieldMessages(lang).employmentTypes[vacancy.employmentType]}
      </p>
      <p className="text-body">
        {salary ? <span className="tabular-nums">{salary} · </span> : null}
        <span className="text-muted-foreground">
          {rich(t.posted(formatDate(vacancy.publishedAt, lang)), { date: (date) => <time dateTime={vacancy.publishedAt}>{date}</time> })}
        </span>
      </p>
    </li>
  );
}

// A named job order links to the job order page of the viewer's partner company; everyone else reads its title, since job
// orders are opened by partners only (decision 3.1).
function JobOrderRow({ lang, jobOrder, partnerSlug }: { lang: Locale; jobOrder: CompanyJobOrder; partnerSlug: string | null }) {
  const t = companyMessages(lang).page;
  return (
    <li className="grid gap-1 py-5">
      <h3 className="text-h3 break-words">
        {partnerSlug && jobOrder.id ? (
          <TextLink href={jobOrderPath(lang, partnerSlug, jobOrder.id)} className="break-words">
            {jobOrder.title}
          </TextLink>
        ) : (
          jobOrder.title
        )}
      </h3>
      <p className="text-body break-words text-muted-foreground">
        {jobOrder.country} ·{" "}
        {rich(t.jobOrderLine(jobOrder.workersNeeded, formatDate(jobOrder.publishedOn, lang)), {
          count: (count) => <span className="tabular-nums">{count}</span>,
          date: (date) => <time dateTime={jobOrder.publishedOn}>{date}</time>,
        })}
      </p>
    </li>
  );
}

// The public company page of an employer (FR-K5, spec section 17): the company's own details, its open vacancies and,
// while release 2b is on, the job orders it chose to name; never the legal name, members, contact details, the plan or an
// anonymous job order (DATA_MODEL.md section 10, NFR-S11).
export function CompanyPageView({ lang, page, actions, partnerSlug = null, logoPath = null }: CompanyPageViewProps) {
  const t = companyMessages(lang).page;
  const website = publicWebsite(page.website);
  const details = [
    { label: t.basedInLabel, value: page.basedIn.name },
    ...(page.industry ? [{ label: t.industry, value: page.industry.name }] : []),
    ...(website
      ? [
          {
            label: t.website,
            value: (
              <TextLink href={website.href} target="_blank" rel="nofollow noopener noreferrer" prefetch={false} className="break-all">
                <span dir="ltr">{website.label}</span>
                <span className="sr-only"> {formsMessages(lang).opensInNewTab}</span>
              </TextLink>
            ),
          },
        ]
      : []),
  ];
  const shown = page.vacancies.length;

  return (
    <div className="@container">
      <article className={cn("grid gap-8", actions && "@4xl:grid-cols-[minmax(0,1fr)_20rem] @4xl:gap-x-12")}>
        <PageHeader
          title={page.displayName}
          breadcrumb={logoPath ? <OrgLogo name={page.displayName} path={logoPath} size="lg" /> : undefined}
          className="animate-rise gap-3 @4xl:col-start-1"
        >
          <p className="text-body break-words text-muted-foreground">
            {[page.industry?.name, t.basedIn(page.basedIn.name)].filter(Boolean).join(" · ")}
          </p>
        </PageHeader>

        {actions ? (
          <div className="@4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
            <Card elevated padding="lg" className="animate-rise gap-4 @4xl:sticky @4xl:top-8">
              {actions}
            </Card>
          </div>
        ) : null}

        <div className="grid content-start gap-10 @4xl:col-start-1">
          <section aria-labelledby="company-about-heading" className="grid gap-3">
            <h2 id="company-about-heading" className="text-h2">
              {t.aboutTheCompany}
            </h2>
            {page.description ? (
              <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{page.description}</p>
            ) : null}
            <DetailList items={details} />
          </section>

          <section aria-labelledby="company-vacancies-heading" className="grid gap-3">
            <h2 id="company-vacancies-heading" className="text-h2">
              {t.openVacancies}
            </h2>
            {shown === 0 ? (
              <EmptyState title={t.noOpenVacancies} description={t.checkBackSoon} />
            ) : (
              <>
                {page.openVacancyCount > shown ? (
                  <p className="text-body text-muted-foreground">{t.newestVacancies(shown, page.openVacancyCount)}</p>
                ) : null}
                <ul className="divide-y border-y">
                  {page.vacancies.map((vacancy) => (
                    <VacancyRow key={vacancy.id} lang={lang} vacancy={vacancy} />
                  ))}
                </ul>
              </>
            )}
          </section>

          {page.jobOrders.length > 0 ? (
            <section aria-labelledby="company-job-orders-heading" className="grid gap-3">
              <h2 id="company-job-orders-heading" className="text-h2">
                {t.jobOrders}
              </h2>
              <p className="text-body text-muted-foreground">{partnerSlug ? t.jobOrdersForPartner : t.jobOrdersForVisitor}</p>
              {page.jobOrderCount > page.jobOrders.length ? (
                <p className="text-body text-muted-foreground">{t.newestJobOrders(page.jobOrders.length, page.jobOrderCount)}</p>
              ) : null}
              <ul className="divide-y border-y">
                {page.jobOrders.map((jobOrder, index) => (
                  <JobOrderRow key={jobOrder.id ?? index} lang={lang} jobOrder={jobOrder} partnerSlug={partnerSlug} />
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}
