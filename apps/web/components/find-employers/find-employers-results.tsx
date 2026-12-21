import { ConnectionActions } from "@/components/connections/connection-actions";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { DeleteSavedSearchButton } from "@/components/find-employers/delete-saved-search-button";
import type { ConnectionAccess } from "@/lib/connections/access";
import { getConnectionStates } from "@/lib/dal/connections";
import { listSavedSearches, searchEmployers, type EmployerJobOrder, type EmployerResult, type FindEmployersRefusal } from "@/lib/dal/find-employers";
import { anonymousJobOrderText, resultCountText, savedSearchText, type ReferenceNames } from "@/lib/find-employers/presentation";
import { FIND_EMPLOYERS_DEFAULT_LIMIT, findEmployersQuery, hasFindEmployersFilters, type FindEmployersFilters } from "@/lib/find-employers/search-params";
import type { Locale } from "@/lib/i18n/locale";
import { findEmployersMessages } from "@/lib/i18n/messages/network/find-employers";
import { findEmployersSearchMessages } from "@/lib/i18n/messages/network/find-employers-search";
import { employerLabel, reasonOf } from "@/lib/job-orders/presentation";
import { workersText } from "@/lib/requirements/presentation";
import {
  billingPath,
  companyDashboardPath,
  companyPagePath,
  findEmployersPath,
  jobOrderPath,
  workforceProfilePath,
} from "@/lib/routes";

export type FindEmployersContext = { lang: Locale; slug: string; names: ReferenceNames; canManage: boolean };

// One job order of a result as the database returned it: the title links the job order page; a reduced one names its
// destination, size and what the partner is missing, with the link that fixes it.
function JobOrderLine({ order, context }: { order: EmployerJobOrder; context: FindEmployersContext }) {
  const { lang, slug, names, canManage } = context;
  const country = names.countries.get(order.countryCode) ?? order.countryCode;
  return (
    <li className="grid gap-1">
      <TextLink href={jobOrderPath(lang, slug, order.id)} className="break-words">
        {order.title}
      </TextLink>
      <span className="text-small text-muted-foreground">
        {country} · {workersText(order.workersNeeded, lang)}
      </span>
      {order.eligible
        ? null
        : order.reasons.map((reason) => {
            const { text, action } = reasonOf(reason, { lang, slug, country, canManage });
            return (
              <span key={reason} className="text-small">
                {text} {action ? <TextLink href={action.href}>{action.label}</TextLink> : null}
              </span>
            );
          })}
    </li>
  );
}

type Company = Extract<EmployerResult, { kind: "company" }>;
type Connection = { access: ConnectionAccess; following: boolean };

// A company (FR-L3 AC7): its name links its company page only while that page is public; its job orders that fit; its
// public vacancies; Follow for a public page. Nothing here comes from anything but search_employers, so no contact
// detail, member or legal name can appear (AC10).
function CompanyCard({ company, context, connection }: { company: Company; context: FindEmployersContext; connection: Connection | null }) {
  const { lang, names } = context;
  const t = findEmployersMessages(lang);
  const facts = [
    company.industryCode ? (names.industries.get(company.industryCode) ?? company.industryCode) : null,
    company.basedInCountry ? (names.countries.get(company.basedInCountry) ?? company.basedInCountry) : null,
    company.openVacancyCount !== null ? t.vacancies(company.openVacancyCount) : null,
  ].filter((fact) => fact !== null);
  return (
    <li className="grid gap-3 py-6 sm:grid-cols-[1fr_auto]">
      <div className="grid gap-2">
        <h2 className="text-h2 break-words">
          {company.slug ? <TextLink href={companyPagePath(lang, company.slug)}>{company.displayName}</TextLink> : company.displayName}
        </h2>
        {facts.length > 0 ? <p className="text-body text-muted-foreground">{facts.join(" · ")}</p> : null}
        {company.jobOrderCount > 0 ? (
          <>
            <p className="text-body">
              {company.jobOrderCount > company.jobOrders.length
                ? t.jobOrdersNewest(company.jobOrderCount, company.jobOrders.length)
                : t.jobOrders(company.jobOrderCount)}
            </p>
            <ul className="grid gap-3" aria-label={t.jobOrdersOf(company.displayName)}>
              {company.jobOrders.map((order) => (
                <JobOrderLine key={order.id} order={order} context={context} />
              ))}
            </ul>
          </>
        ) : null}
      </div>
      {connection ? (
        <div className="sm:justify-self-end">
          <ConnectionActions
            lang={lang}
            organizationId={company.employerId}
            name={company.displayName}
            access={connection.access}
            saved={false}
            following={connection.following}
            next={findEmployersPath(lang, context.slug)}
          />
        </div>
      ) : null}
    </li>
  );
}

// A job order whose employer is not named to this partner (decision 3.2, NFR-S11): "Company not named", the industry and
// the neutral title, and the way to the job order; no Follow, since nothing says whom to follow.
function AnonymousJobOrderCard({ order, context }: { order: EmployerJobOrder; context: FindEmployersContext }) {
  const { lang, slug, names, canManage } = context;
  const country = names.countries.get(order.countryCode) ?? order.countryCode;
  const t = findEmployersMessages(lang);
  return (
    <li className="grid gap-2 py-6">
      <h2 className="text-h2">{employerLabel(null, lang)}</h2>
      <p className="text-body break-words">{anonymousJobOrderText(order.title, order.industryCode, names)}</p>
      {order.eligible ? null : (
        <ul className="grid gap-1 text-body" aria-label={t.whyOnlyTitle(order.title)}>
          {order.reasons.map((reason) => {
            const { text, action } = reasonOf(reason, { lang, slug, country, canManage });
            return (
              <li key={reason}>
                {text} {action ? <TextLink href={action.href}>{action.label}</TextLink> : null}
              </li>
            );
          })}
        </ul>
      )}
      <p>
        <TextLink href={jobOrderPath(lang, slug, order.id)}>
          {t.openJobOrder}
          <span className="sr-only">: {order.title}</span>
        </TextLink>
      </p>
    </li>
  );
}

// Why the page shows a company no results (FR-L3 AC1, AC8), with the way forward where there is one.
export function FindEmployersRefusalNotice({ reason, context }: { reason: FindEmployersRefusal; context: FindEmployersContext }) {
  const { lang, slug, canManage } = context;
  const t = findEmployersMessages(lang);
  const action =
    reason === "plan_required"
      ? canManage
        ? { href: billingPath(lang, slug), label: t.choosePlan }
        : null
      : reason === "not_listed"
        ? { href: companyDashboardPath(lang, "recruitment", slug), label: t.seeReview }
        : reason === "profile_hidden"
          ? { href: `${workforceProfilePath(lang, slug)}#moderation-heading`, label: t.seeDecision }
          : null;
  return (
    <Notice tone="info" role="status">
      <p>{t.refusals[reason]}</p>
      {action ? (
        <p className="mt-2">
          <TextLink href={action.href}>{action.label}</TextLink>
        </p>
      ) : reason === "plan_required" ? (
        <p className="mt-2">{t.askOwner}</p>
      ) : null}
    </Notice>
  );
}

type ResultsProps = {
  lang: Locale;
  slug: string;
  organizationId: string;
  filters: FindEmployersFilters;
  names: ReferenceNames;
  canManage: boolean;
};

// The results of one address, streamed behind a skeleton by the page; an error here reaches the route's error boundary,
// which toasts and offers a retry (FR-L3 AC11).
export async function FindEmployersResults({ lang, slug, organizationId, filters, names, canManage }: ResultsProps) {
  const context: FindEmployersContext = { lang, slug, names, canManage };
  const t = findEmployersMessages(lang);
  const search = await searchEmployers(organizationId, filters);
  if (search.state === "rate_limited") {
    return (
      <Notice tone="warning" role="alert">
        <p className="font-semibold">{t.tooManySearches}</p>
      </Notice>
    );
  }
  if (search.state === "advanced_required") {
    return (
      <Notice tone="warning" role="alert">
        <p className="font-semibold">{t.advancedRequired}</p>
        <p className="mt-2">
          <TextLink href={findEmployersPath(lang, slug, findEmployersQuery({ ...filters, occupation: undefined, min_workers: undefined, cursor: undefined }))}>
            {t.searchWithoutThem}
          </TextLink>
        </p>
      </Notice>
    );
  }
  if (search.state === "refused") return <FindEmployersRefusalNotice reason={search.reason} context={context} />;

  const { results, nextCursor, cursorIgnored } = search;
  const filtered = hasFindEmployersFilters(filters);
  const ignoredCursor = cursorIgnored ? (
    <Notice tone="warning" role="alert">
      {findEmployersSearchMessages(lang).errors.cursor}
    </Notice>
  ) : null;
  if (results.length === 0) {
    return (
      <div className="grid gap-4">
        {ignoredCursor}
        <div role="status">
          <EmptyState
            title={filtered ? t.noMatchTitle : t.noneTitle}
            description={filtered ? t.noMatchDescription : t.noneDescription}
          >
            {filtered ? (
              <TextLink standalone href={findEmployersPath(lang, slug)}>
                {t.clearFilters}
              </TextLink>
            ) : (
              <TextLink standalone href={`${workforceProfilePath(lang, slug)}#where-you-serve-heading`}>
                {t.editWhereYouServe}
              </TextLink>
            )}
          </EmptyState>
        </div>
      </div>
    );
  }

  const companies = results.flatMap((result) => (result.kind === "company" && result.slug ? [result] : []));
  const connections = await getConnectionStates(companies.map(({ employerId }) => ({ id: employerId, type: "employer" as const })));

  return (
    <div className="grid gap-4">
      {ignoredCursor}
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {resultCountText(results.length, nextCursor !== null, lang)}
      </p>
      <ul aria-label={t.results} className="animate-stagger divide-y border-y">
        {results.map((result) =>
          result.kind === "company" ? (
            <CompanyCard
              key={result.employerId}
              company={result}
              context={context}
              connection={
                result.slug
                  ? {
                      access: connections.access.get(result.employerId) ?? { kind: "none" },
                      following: connections.followed.has(result.employerId),
                    }
                  : null
              }
            />
          ) : (
            <AnonymousJobOrderCard key={result.jobOrder.id} order={result.jobOrder} context={context} />
          ),
        )}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6">
        {nextCursor ? (
          <TextLink standalone href={findEmployersPath(lang, slug, findEmployersQuery({ ...filters, cursor: nextCursor }))}>
            {t.showMore}
          </TextLink>
        ) : null}
        {filters.cursor && !cursorIgnored ? (
          <TextLink standalone href={findEmployersPath(lang, slug, findEmployersQuery({ ...filters, cursor: undefined }))}>
            {t.backToFirstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}

// The searches the company saved (FR-L3 AC9), each with the way back to its results and Delete.
export async function SavedSearches({ lang, slug, organizationId, names }: Omit<ResultsProps, "filters" | "canManage">) {
  const saved = await listSavedSearches(organizationId);
  const t = findEmployersMessages(lang);
  return (
    <section aria-labelledby="saved-searches-heading" className="grid gap-3">
      <h2 id="saved-searches-heading" className="text-h2">
        {t.savedSearches}
      </h2>
      {saved.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.noSavedSearches}</p>
      ) : (
        <ul className="grid gap-2">
          {saved.map((search) => {
            const label = savedSearchText(search, names, lang);
            const query = findEmployersQuery({
              destination: search.destination ?? undefined,
              industry: search.industry ?? undefined,
              occupation: search.occupation ?? undefined,
              min_workers: search.minWorkers ?? undefined,
              limit: FIND_EMPLOYERS_DEFAULT_LIMIT,
            });
            return (
              <li key={search.id} className="flex flex-wrap items-center justify-between gap-3">
                <TextLink href={findEmployersPath(lang, slug, query)}>{label}</TextLink>
                <DeleteSavedSearchButton slug={slug} id={search.id} label={label} />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
