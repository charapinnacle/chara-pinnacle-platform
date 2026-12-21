import { ConnectionActions } from "@/components/connections/connection-actions";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { OrgLogo } from "@/components/organization/org-logo";
import { LinkButton } from "@/components/layout/link-button";
import { hasConnectionActions, type ConnectionAccess } from "@/lib/connections/access";
import { getConnectionStates } from "@/lib/dal/connections";
import { getOrganizationLogos } from "@/lib/dal/organization-logos";
import { searchPartners, type PartnerResult } from "@/lib/dal/partner-search";
import { getCountries } from "@/lib/dal/reference";
import { getCurrentUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { partnersDirectoryMessages } from "@/lib/i18n/messages/public/partners-directory";
import { rich } from "@/lib/i18n/rich";
import { viewerOf, type Viewer } from "@/lib/jobs/viewer";
import type { Named } from "@/lib/partners/profile";
import {
  hasPartnerFilters,
  partnerDirectoryPath,
  type PartnerDirectoryKind,
  type PartnerSearchFilters,
} from "@/lib/partners/search-params";
import { loginPath, partnerProfilePath } from "@/lib/routes";

type Connection = { access: ConnectionAccess; saved: boolean; following: boolean };

type CardProps = {
  lang: string;
  countryNames: ReadonlyMap<string, string>;
  kind: PartnerDirectoryKind;
  partner: PartnerResult;
  basedIn: string;
  viewer: Viewer;
  connection: Connection;
  logoPath: string | null;
};

// A card names what an employer decides on and nothing else (FR-L1 AC4, AC8; FR-L2 AC6): the partner's own fields, the
// freshness of its capacity and the filters it matched. A staffing card adds its staffing types and the workers of its
// fresh listings per occupation, each with its confirmation date, and marks a recruitment company that also offers
// staffing. No badge, score, plan or word of verification [d1.1, d2.5].
function PartnerCard({ lang, countryNames, kind, partner, basedIn, viewer, connection, logoPath }: CardProps) {
  const locale = asLocale(lang);
  const t = partnersDirectoryMessages(locale);
  const names = (items: readonly Named[], name: (item: Named) => string) => items.map(name).join(t.listSeparator);
  const dated = (text: (date: string) => string, iso: string) =>
    rich(text(formatDate(iso, locale)), { time: (chunk) => <time dateTime={iso}>{chunk}</time> });
  const staffing = kind === "staffing";
  const profilePath = partnerProfilePath(lang, partner.slug);
  return (
    <li className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-6">
      <div className="grid min-w-0 gap-1">
        <div className="flex items-center gap-3">
          <OrgLogo name={partner.displayName} path={logoPath} size="sm" />
          <h2 className="min-w-0 text-h2">
            <TextLink href={profilePath} className="break-words">
              {partner.displayName}
            </TextLink>
          </h2>
        </div>
        {staffing && partner.alsoOffersStaffing ? (
          <p className="text-small text-muted-foreground">{t.card.alsoOffersStaffing}</p>
        ) : null}
        <p className="text-body text-muted-foreground">{t.card.basedIn(basedIn)}</p>
        {partner.servedCountries.length > 0 ? (
          <p className="text-body break-words">
            {(staffing ? t.card.marketsServed : t.card.recruitsFor)(names(partner.servedCountries, ({ code, name }) => countryNames.get(code) ?? name))}
          </p>
        ) : null}
        {staffing && partner.staffingTypes.length > 0 ? (
          <p className="text-body">
            {t.card.staffingTypes(
              partner.staffingTypes
                .flatMap((type) => (type === "staffing" ? [] : [workforceOfferLabels(locale).staffingTypes[type]]))
                .join(t.listSeparator),
            )}
          </p>
        ) : null}
        {partner.mainOccupations.length > 0 ? (
          <p className="text-body break-words">{t.card.mainOccupations(names(partner.mainOccupations, ({ name }) => name))}</p>
        ) : null}
        {staffing && partner.availableWorkforce === null ? (
          <p className="text-small text-muted-foreground">
            <TextLink href={loginPath(lang, profilePath)}>
              {t.card.signIn}
              <span className="sr-only">{t.card.toSeeWorkforceOf(partner.displayName)}</span>
            </TextLink>
            <span aria-hidden>{t.card.toSeeWorkforce}</span>
          </p>
        ) : null}
        {staffing && partner.availableWorkforce && partner.availableWorkforce.length > 0 ? (
          <ul aria-label={t.card.workforceOf(partner.displayName)} className="grid gap-0.5 text-body">
            {partner.availableWorkforce.map((item) => (
              <li key={item.occupation} className="break-words">
                {dated((date) => t.card.workforceLine(item.occupation, item.available, date), item.confirmedAt)}
              </li>
            ))}
          </ul>
        ) : null}
        {!staffing && partner.capacityConfirmedAt ? (
          <p className="text-small text-muted-foreground">
            {dated(t.card.capacityConfirmed, partner.capacityConfirmedAt)}
          </p>
        ) : null}
        {partner.matchedFilters.length > 0 ? (
          <p className="text-small text-muted-foreground">
            {t.card.matches(partner.matchedFilters.map((name) => t.matchedFilters[name]).join(t.listSeparator))}
          </p>
        ) : null}
      </div>
      {viewer === "visitor" || hasConnectionActions(connection.access) ? (
        <div className="flex flex-wrap gap-2 sm:justify-end">
          {viewer === "visitor" ? (
            <LinkButton href={loginPath(lang, profilePath)} variant="secondary">
              {t.card.signInToContact}
              <span className="sr-only normal-case">{t.card.signInToContactName(partner.displayName)}</span>
            </LinkButton>
          ) : null}
          <ConnectionActions
            lang={lang}
            organizationId={partner.id}
            name={partner.displayName}
            access={connection.access}
            saved={connection.saved}
            following={connection.following}
            next={profilePath}
          />
        </div>
      ) : null}
    </li>
  );
}

// The results of one address, streamed behind a skeleton by the page; an error here reaches the route's error boundary,
// which toasts and offers a retry (FR-L1 AC10, FR-L2 AC10).
export async function PartnerResults({ lang, kind, filters }: { lang: string; kind: PartnerDirectoryKind; filters: PartnerSearchFilters }) {
  const locale = asLocale(lang);
  const t = partnersDirectoryMessages(locale);
  const [search, countries, user] = await Promise.all([searchPartners(kind, filters), getCountries(locale), getCurrentUser()]);
  const otherKind: PartnerDirectoryKind = kind === "staffing" ? "recruitment" : "staffing";

  if (search.state === "rate_limited") {
    return (
      <Notice tone="warning" role="alert">
        <p className="font-semibold">{t.rateLimited}</p>
      </Notice>
    );
  }
  const basic: PartnerSearchFilters = {
    ...filters,
    capacity: undefined,
    within_days: undefined,
    sources_from: filters.sources_from?.slice(0, 1),
    cursor: undefined,
  };
  if (search.state === "advanced_needs_sign_in") {
    return (
      <Notice tone="warning" role="alert">
        <p className="font-semibold">{t.advanced.signInTitle}</p>
        <p>{kind === "staffing" ? t.advanced.signInStaffing : t.advanced.signInRecruitment}</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <TextLink standalone href={loginPath(lang, partnerDirectoryPath(lang, kind, filters))}>
            {t.advanced.signIn}
          </TextLink>
          <TextLink standalone href={partnerDirectoryPath(lang, kind, basic)}>
            {t.advanced.searchWithout}
          </TextLink>
        </div>
      </Notice>
    );
  }
  if (search.state === "advanced_not_in_plan") {
    return (
      <Notice tone="warning" role="alert">
        <p className="font-semibold">{t.advanced.planTitle}</p>
        <p>{kind === "staffing" ? t.advanced.planStaffing : t.advanced.planRecruitment}</p>
        <p className="mt-2">
          <TextLink standalone href={partnerDirectoryPath(lang, kind, basic)}>
            {t.advanced.searchWithout}
          </TextLink>
        </p>
      </Notice>
    );
  }

  const { results, nextCursor } = search;
  const viewer = viewerOf(user);
  const [connections, logos] = await Promise.all([
    getConnectionStates(results.map(({ id, organizationType }) => ({ id, type: organizationType }))),
    getOrganizationLogos(results.map(({ id }) => id)),
  ]);
  const countryNames = new Map(countries.map(({ code, name }) => [code, name]));
  const filtered = hasPartnerFilters(filters);

  if (results.length === 0) {
    return (
      <div role="status">
        <EmptyState
          title={filtered ? t.empty.noMatch[kind] : t.empty.noneListed[kind]}
          description={filtered ? t.empty.tryFewer : t.empty.checkBack}
        >
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {filtered ? (
              <TextLink standalone href={partnerDirectoryPath(lang, kind)}>
                {t.empty.clearFilters}
              </TextLink>
            ) : null}
            <TextLink standalone href={partnerDirectoryPath(lang, otherKind)}>
              {t.directoryNames[otherKind]}
            </TextLink>
          </div>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {(nextCursor !== null ? t.shownWithMore : t.shown)[kind](results.length)}
      </p>
      <ul className="animate-stagger divide-y border-y">
        {results.map((partner) => (
          <PartnerCard
            key={partner.id}
            lang={lang}
            countryNames={countryNames}
            kind={kind}
            partner={partner}
            basedIn={countryNames.get(partner.basedInCountry) ?? partner.basedInCountry}
            viewer={viewer}
            logoPath={logos.get(partner.id) ?? null}
            connection={{
              access: connections.access.get(partner.id) ?? { kind: "none" },
              saved: connections.saved.has(partner.id),
              following: connections.followed.has(partner.id),
            }}
          />
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6">
        {nextCursor ? (
          <TextLink standalone href={partnerDirectoryPath(lang, kind, { ...filters, cursor: nextCursor })}>
            {t.showMore}
          </TextLink>
        ) : null}
        {filters.cursor ? (
          <TextLink standalone href={partnerDirectoryPath(lang, kind, { ...filters, cursor: undefined })}>
            {t.backToFirst}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}
