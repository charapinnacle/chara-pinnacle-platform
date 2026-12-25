import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { InviteToJob } from "@/components/connections/invite-to-job";
import { SendContactRequest } from "@/components/contact-requests/send-contact-request";
import { SaveCardButton } from "@/components/find-workers/save-card-button";
import { WorkerCard, type CardNames } from "@/components/find-workers/worker-card";
import { LinkButton } from "@/components/layout/link-button";
import { sentStatusLabel } from "@/lib/contact-requests/presentation";
import { cardContactRequests, type CardContactState, type OpenVacancy } from "@/lib/dal/contact-requests";
import { fullProfileCards } from "@/lib/dal/full-profile";
import {
  listSavedWorkerCards,
  savedCardIds,
  searchWorkers,
  type FindWorkersRefusal,
  type SavedWorkerCard,
} from "@/lib/dal/find-workers";
import type { WorkerCardData } from "@/lib/find-workers/card";
import { matchedOnText, resultCountText, type DirectContact } from "@/lib/find-workers/presentation";
import {
  findWorkersQuery,
  hasFindWorkersFilters,
  withoutAdvancedFilters,
  type FindWorkersFilters,
} from "@/lib/find-workers/search-params";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { findWorkersMessages } from "@/lib/i18n/messages/network/find-workers";
import { findWorkersSearchMessages } from "@/lib/i18n/messages/network/find-workers-search";
import { rich } from "@/lib/i18n/rich";
import { RECRUITMENT_DIRECTORY_PATH } from "@/lib/public/navigation";
import { billingPath, companyDashboardPath, findWorkersPath, orgContactRequestsPath, workforceProfilePath } from "@/lib/routes";

export type FindWorkersContext = {
  lang: Locale;
  slug: string;
  names: CardNames;
  canManage: boolean;
  partnerSegment: "recruitment" | "staffing" | null;
  requirementId: string | null;
  // The requirement's country, which list_saved_worker_cards reads the rules for.
  requirementCountry: string | null;
  // The open vacancies a contact request may invite the worker to (an employer's; none for a partner).
  vacancies: readonly OpenVacancy[];
};

const cardLabel = (card: WorkerCardData, names: CardNames, lang: Locale) =>
  card.occupation_id ? (names.occupations[card.occupation_id] ?? card.occupation_id) : findWorkersMessages(lang).worker;

// What the direct-hiring rules mean for contacting the worker (FR-Q2 AC6, AC10, SOP P2-31 step Rules): nothing to add
// while direct contact is allowed; otherwise why not, with the rule's notice and the way to recruitment partners that
// source from the worker's country.
function ContactRule({ lang, directContact, notice, country, countryName }: {
  lang: Locale;
  directContact: DirectContact;
  notice: string;
  country: string;
  countryName: string;
}) {
  if (directContact === "allowed") return null;
  const t = findWorkersMessages(lang);
  return (
    <Notice tone="info">
      <p className="font-semibold">{t.directContact[directContact]}</p>
      <p className="mt-1">{notice}</p>
      <p className="mt-2">
        <TextLink href={`/${lang}/${RECRUITMENT_DIRECTORY_PATH}?sources_from=${country}`}>
          {t.findPartnersFrom(countryName)}
        </TextLink>
      </p>
    </Notice>
  );
}

// Contacting the worker (FR-Q3 AC12): "Send contact request" while the rules allow direct contact and the organisation may
// send one; once a request stops it, the date it was sent and how it stands, linked to the organisation's requests. Once
// the worker accepted, Invite to job sends an invitation to apply in their conversation (FR-P2 step Invite to job, V71).
function ContactAction({ card, directContact, destination, contact, context, fullProfile }: {
  card: WorkerCardData;
  directContact: DirectContact;
  destination: string | null;
  contact: CardContactState | undefined;
  context: FindWorkersContext;
  fullProfile: boolean;
}) {
  const { lang, slug, names, vacancies } = context;
  if (contact && !contact.canSend) {
    const sentAt = contact.sentAt;
    return (
      <div className="grid gap-2 text-small text-muted-foreground">
        <p>
          {rich(findWorkersMessages(lang).requestSentOn(formatDate(sentAt, lang)), {
            time: (chunk) => <time dateTime={sentAt}>{chunk}</time>,
          })}{" "}
          · <TextLink href={orgContactRequestsPath(lang, slug)}>{sentStatusLabel(contact.status, lang)}</TextLink>
        </p>
        {contact.status === "accepted" ? (
          <InviteToJob slug={slug} target={{ contactRequestId: contact.requestId }} workerLabel={cardLabel(card, names, lang)} vacancies={vacancies} />
        ) : null}
      </div>
    );
  }
  if (directContact !== "allowed") return null;
  return (
    <SendContactRequest
      slug={slug}
      cardId={card.card_id}
      cardLabel={cardLabel(card, names, lang)}
      destination={destination}
      vacancies={vacancies}
      fullProfile={fullProfile}
    />
  );
}

type ResultCardProps = {
  card: WorkerCardData;
  directContact: DirectContact;
  // The destination the rules of directContact were read for (null: the organisation's country).
  destination: string | null;
  notice: string;
  matched: string | null;
  saved: boolean;
  contact: CardContactState | undefined;
  context: FindWorkersContext;
  // The worker made the full profile visible and the organisation may open it.
  fullProfile: boolean;
};

function ResultCard({ card, directContact, destination, notice, matched, saved, contact, context, fullProfile }: ResultCardProps) {
  const { lang, slug, names, requirementId } = context;
  const t = findWorkersMessages(lang);
  return (
    <li className="grid gap-3">
      <WorkerCard card={card} names={names} lang={lang} />
      {matched ? <p className="text-small text-muted-foreground">{matched}</p> : null}
      <ContactRule
        lang={lang}
        directContact={directContact}
        notice={notice}
        country={card.current_country}
        countryName={names.countries[card.current_country] ?? card.current_country}
      />
      <div className="flex flex-wrap items-center gap-3">
        <ContactAction card={card} directContact={directContact} destination={destination} contact={contact} context={context} fullProfile={fullProfile} />
        <SaveCardButton slug={slug} cardId={card.card_id} requirementId={requirementId} saved={saved} cardLabel={cardLabel(card, names, lang)} />
        {fullProfile ? (
          <LinkButton href={`${findWorkersPath(lang, slug)}/${card.card_id}`} variant="secondary">
            {t.viewFullProfile}
            <span className="sr-only">{t.ofWorker(cardLabel(card, names, lang))}</span>
          </LinkButton>
        ) : null}
      </div>
    </li>
  );
}

// Why the page shows an organisation no workers (FR-Q2 AC1, AC11), with the way forward where there is one.
export function FindWorkersRefusalNotice({ reason, context }: { reason: FindWorkersRefusal; context: FindWorkersContext }) {
  const { lang, slug, canManage, partnerSegment } = context;
  const t = findWorkersMessages(lang);
  const action =
    reason === "plan_required"
      ? canManage
        ? { href: billingPath(lang, slug), label: t.upgradePlan }
        : null
      : reason === "not_listed" && partnerSegment
        ? { href: companyDashboardPath(lang, partnerSegment, slug), label: t.seeReview }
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
  organizationId: string;
  filters: FindWorkersFilters;
  context: FindWorkersContext;
  languages: Record<string, string>;
};

// The results of one address, streamed behind a skeleton by the page; an error here reaches the route's error boundary,
// which toasts and offers a retry (FR-Q2 AC10).
export async function FindWorkersResults({ organizationId, filters, context, languages }: ResultsProps) {
  const { lang, slug } = context;
  const t = findWorkersMessages(lang);
  const [search, saved] = await Promise.all([
    searchWorkers(organizationId, filters),
    savedCardIds(organizationId, context.requirementId),
  ]);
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
          <TextLink href={findWorkersPath(lang, slug, findWorkersQuery({ ...withoutAdvancedFilters(filters), cursor: undefined }))}>
            {t.searchWithoutThem}
          </TextLink>
        </p>
      </Notice>
    );
  }
  if (search.state === "refused") return <FindWorkersRefusalNotice reason={search.reason} context={context} />;

  const { results, nextCursor, cursorIgnored } = search;
  const cardIds = results.map(({ card }) => card.card_id);
  const [contacts, fullProfiles] = await Promise.all([
    cardContactRequests(organizationId, cardIds),
    fullProfileCards(organizationId, cardIds),
  ]);
  const ignoredCursor = cursorIgnored ? (
    <Notice tone="warning" role="alert">
      {findWorkersSearchMessages(lang).errors.cursor}
    </Notice>
  ) : null;
  const filtered = hasFindWorkersFilters(filters);
  const clearHref = findWorkersPath(lang, slug, findWorkersQuery({ limit: filters.limit, requirement: filters.requirement }));

  return (
    <section aria-labelledby="find-workers-results-heading" className="grid gap-4">
      <h2 id="find-workers-results-heading" className="sr-only">
        {t.results}
      </h2>
      {ignoredCursor}
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {resultCountText(results.length, nextCursor !== null, lang)}
      </p>
      {results.length === 0 ? (
        <EmptyState
          title={filtered ? t.noMatchTitle : t.noneVisibleTitle}
          description={filtered ? t.noMatchDescription : t.noneVisibleDescription}
        >
          {filtered ? (
            <TextLink standalone href={clearHref}>
              {t.clearFilters}
            </TextLink>
          ) : null}
        </EmptyState>
      ) : (
        <ul aria-label={t.workers} className="animate-stagger grid gap-6">
          {results.map(({ card, directContact, notice, matchedOn }) => (
            <ResultCard
              key={card.card_id}
              card={card}
              directContact={directContact}
              destination={filters.destination ?? null}
              notice={notice}
              matched={matchedOnText(matchedOn, { ...filters, languages, countries: context.names.countries }, lang)}
              saved={saved.has(card.card_id)}
              contact={contacts.get(card.card_id)}
              context={context}
              fullProfile={fullProfiles.has(card.card_id)}
            />
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-x-6">
        {nextCursor ? (
          <TextLink standalone href={findWorkersPath(lang, slug, findWorkersQuery({ ...filters, cursor: nextCursor }))}>
            {t.showMore}
          </TextLink>
        ) : null}
        {filters.cursor && !cursorIgnored ? (
          <TextLink standalone href={findWorkersPath(lang, slug, findWorkersQuery({ ...filters, cursor: undefined }))}>
            {t.backToFirstPage}
          </TextLink>
        ) : null}
      </div>
    </section>
  );
}

function SavedCard({
  saved,
  contact,
  context,
  fullProfile,
}: {
  saved: SavedWorkerCard;
  contact: CardContactState | undefined;
  context: FindWorkersContext;
  fullProfile: boolean;
}) {
  if (!saved.visible) {
    const t = findWorkersMessages(context.lang);
    return (
      <li className="grid gap-3 rounded-lg border p-4">
        <p className="text-body">{t.noLongerVisible}</p>
        <div>
          <SaveCardButton slug={context.slug} cardId={saved.cardId} requirementId={context.requirementId} saved cardLabel={t.noLongerVisibleLabel} />
        </div>
      </li>
    );
  }
  return (
    <ResultCard
      card={saved.card}
      directContact={saved.directContact}
      destination={context.requirementCountry}
      notice={saved.notice}
      matched={null}
      saved
      contact={contact}
      context={context}
      fullProfile={fullProfile}
    />
  );
}

// The cards saved for the requirement the search was opened from, or for the organisation (FR-Q2 AC12, SOP step Act).
export async function SavedWorkers({ organizationId, context }: { organizationId: string; context: FindWorkersContext }) {
  const t = findWorkersMessages(context.lang);
  const saved = await listSavedWorkerCards(organizationId, context.requirementId);
  const visibleIds = saved.filter((item) => item.visible).map((item) => item.cardId);
  const [contacts, fullProfiles] = await Promise.all([
    cardContactRequests(organizationId, visibleIds),
    fullProfileCards(organizationId, visibleIds),
  ]);
  return (
    <section aria-labelledby="saved-workers-heading" className="grid gap-3">
      <h2 id="saved-workers-heading" className="text-h2">
        {context.requirementId ? t.savedForRequirement : t.savedWorkers}
      </h2>
      {saved.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.noSaved}</p>
      ) : (
        <ul aria-label={t.savedWorkers} className="grid gap-6">
          {saved.map((item) => (
            <SavedCard
              key={item.cardId}
              saved={item}
              contact={contacts.get(item.cardId)}
              context={context}
              fullProfile={fullProfiles.has(item.cardId)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
