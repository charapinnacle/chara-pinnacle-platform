import { TabLinks } from "@/components/layout/tab-links";
import { Handshake } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as z from "zod";
import { WithdrawContactRequest } from "@/components/contact-requests/withdraw-contact-request";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { organizationCrumb } from "@/lib/app/navigation";
import {
  contactRequestStatuses,
  contactRequestTones,
  isContactRequestStatus,
  contactAgainFrom,
  contactRequestPeriods,
  sentNextStep,
  type ContactRequestPeriods,
  sentStatusLabel,
  type ContactRequestStatus,
} from "@/lib/contact-requests/presentation";
import { listSentContactRequests, type SentContactRequest } from "@/lib/dal/contact-requests";
import { getCountries, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { getPublicSettings } from "@/lib/dal/settings";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { contactRequestsMessages } from "@/lib/i18n/messages/network/contact-requests";
import { rich } from "@/lib/i18n/rich";
import { appealPath, conversationPath, findWorkersPath, orgContactRequestsPath } from "@/lib/routes";
import { WorkerTabs } from "@/components/layout/section-tabs";

// Nothing about a worker who has not accepted is in the title or the metadata (NFR-S9).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/contact-requests">): Promise<Metadata> {
  return { title: contactRequestsMessages((await params).lang).title, robots: { index: false } };
}

const cursorSchema = z.object({ at: z.iso.datetime({ offset: true }), id: z.uuid() });

function parseCursor(value: unknown): { at: string; id: string } | null {
  if (typeof value !== "string") return null;
  const [at, id] = value.split("|");
  const parsed = cursorSchema.safeParse({ at, id });
  return parsed.success ? parsed.data : null;
}

function pagePath(lang: string, slug: string, status: ContactRequestStatus | null, before?: string): string {
  const path = orgContactRequestsPath(lang, slug, status ?? undefined);
  if (!before) return path;
  return `${path}${path.includes("?") ? "&" : "?"}${new URLSearchParams({ before }).toString()}`;
}

type Names = { occupations: Record<string, string>; countries: Record<string, string> };

// How the organisation names the worker of a request: by first and last name once the worker accepted, by the card
// otherwise (FR-Q3 AC7, NFR-S9).
function workerLabel(request: SentContactRequest, names: Names, lang: Locale): string {
  if (request.workerName) return request.workerName;
  if (request.occupationId) return names.occupations[request.occupationId] ?? request.occupationId;
  return contactRequestsMessages(lang).workerGone;
}

function RequestItem({ request, lang, slug, names, messaging, periods }: {
  request: SentContactRequest;
  periods: ContactRequestPeriods;
  lang: Locale;
  slug: string;
  names: Names;
  messaging: boolean;
}) {
  const t = contactRequestsMessages(lang);
  const label = workerLabel(request, names, lang);
  const time = (chunk: string, at: string) => <time dateTime={at}>{chunk}</time>;
  const country = request.currentCountry ? (names.countries[request.currentCountry] ?? request.currentCountry) : null;
  return (
    <Card as="li" padding="lg" className="gap-2">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h2 className="text-h3 min-w-0 wrap-anywhere">{label}</h2>
        <StatusBadge status={contactRequestTones[request.status]}>{sentStatusLabel(request.status, lang)}</StatusBadge>
      </div>
      <p className="text-body text-muted-foreground">
        {[request.headline, country].filter(Boolean).join(" · ")}
        {request.headline || country ? " · " : ""}
        {rich((request.sentByMe ? t.sentByYou : t.sent)(formatDate(request.createdAt, lang)), {
          time: (chunk) => time(chunk, request.createdAt),
        })}
      </p>
      <p className="text-body leading-relaxed whitespace-pre-line wrap-anywhere">{request.message}</p>
      {request.jobTitle ? <p className="text-body">{t.vacancy(request.jobTitle)}</p> : null}
      {request.hiddenBy !== null ? (
        <p className="text-small">
          <strong>{t.hiddenTitle}</strong> {t.hiddenBody} <TextLink href={appealPath(lang, request.hiddenBy)}>{t.appeal}</TextLink>
        </p>
      ) : null}
      <p className="text-small text-muted-foreground">
        {sentNextStep(request, periods, lang)}
        {request.status === "pending" ? (
          <> {rich(t.closesOn(formatDate(request.expiresAt, lang)), { time: (chunk) => time(chunk, request.expiresAt) })}</>
        ) : null}
      </p>
      {request.status === "pending" ? (
        <div>
          <WithdrawContactRequest
            slug={slug}
            requestId={request.id}
            cardLabel={label}
            againFrom={contactAgainFrom({ ...request, status: "withdrawn" }, periods)}
          />
        </div>
      ) : null}
      {request.status === "accepted" && request.conversationId ? (
        <p>
          <TextLink href={conversationPath(lang, slug, request.conversationId)}>{t.openConversationWithWorker(label)}</TextLink>
        </p>
      ) : request.status === "accepted" && messaging ? (
        <div>
          <MessageButton contextType="contact_request" contextId={request.id} slug={slug} recipient={label} />
        </div>
      ) : null}
    </Card>
  );
}

// The contact requests an organisation sent from Find Workers (FR-Q3 AC7, AC8, AC10; SOP steps Send and Reveal; NFR-U4),
// for every member while Find Workers is released; owners and admins at aal2, as for applicant data, since an accepted
// request names the worker. Newest first, 20 a page, with a filter by status in the address.
export default async function OrganizationContactRequestsPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/contact-requests">) {
  const [{ lang: rawLang, slug }, raw] = await Promise.all([params, searchParams]);
  const lang = asLocale(rawLang);
  const t = contactRequestsMessages(lang);
  if (!(await isReleased("release_find_workers"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  const status = isContactRequestStatus(raw.status) ? raw.status : null;
  const cursor = parseCursor(raw.before);
  const [page, occupations, countries, messaging, settings] = await Promise.all([
    listSentContactRequests(organization.id, { status, cursor }),
    getOccupations(),
    getCountries(lang),
    isReleased("release_messaging"),
    getPublicSettings(),
  ]);
  const periods = contactRequestPeriods(settings);
  const names: Names = {
    occupations: Object.fromEntries(occupations.map(({ code, label }) => [code, label])),
    countries: Object.fromEntries(countries.map(({ code, name }) => [code, name])),
  };
  const filters: (ContactRequestStatus | null)[] = [null, ...contactRequestStatuses];

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={t.orgDescription}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.title }]} />}
      />
      <WorkerTabs lang={lang} slug={slug} current="contact-requests" />
      <TabLinks
        label={t.filterLabel}
        items={filters.map((value) => ({
          key: value ?? "all",
          href: pagePath(lang, slug, value),
          label: t.filters[value ?? "all"],
          current: value === status,
        }))}
      />
      {page.items.length === 0 ? (
        <div role="status">
          <EmptyState
            icon={Handshake}
            title={status ? t.emptyFiltered : t.emptyOrgTitle}
            description={t.emptyOrgDescription}
          >
            <TextLink standalone href={findWorkersPath(lang, slug)}>
              {t.findWorkers}
            </TextLink>
          </EmptyState>
        </div>
      ) : (
        <ul aria-label={t.title} className="grid gap-3">
          {page.items.map((request) => (
            <RequestItem key={request.id} request={request} lang={lang} slug={slug} names={names} messaging={messaging} periods={periods} />
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-x-6">
        {page.nextCursor ? (
          <TextLink standalone href={pagePath(lang, slug, status, page.nextCursor)}>
            {t.older}
          </TextLink>
        ) : null}
        {cursor ? (
          <TextLink standalone href={pagePath(lang, slug, status)}>
            {t.newest}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}
