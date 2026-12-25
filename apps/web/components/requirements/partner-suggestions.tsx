import { ConnectionActions } from "@/components/connections/connection-actions";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { InvitationStatusBadge } from "@/components/invitations/invitation-status";
import { InviteCheckbox, InviteSelection } from "@/components/invitations/invite-selection";
import { hasConnectionActions, type ConnectionAccess } from "@/lib/connections/access";
import { getConnectionStates } from "@/lib/dal/connections";
import type { Requirement } from "@/lib/dal/requirements";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { requirementSuggestionTexts } from "@/lib/i18n/messages/network/requirement-suggestions";
import { partnersDirectoryMessages } from "@/lib/i18n/messages/public/partners-directory";
import { rich } from "@/lib/i18n/rich";
import type { InvitationStatus, InvitationUsage } from "@/lib/invitations/presentation";
import { partnerDirectoryPath, type PartnerDirectoryKind } from "@/lib/partners/search-params";
import {
  criteriaLists,
  latestConfirmation,
  noSuggestionsText,
  partnerKindText,
  suggestionCountText,
  suggestionSentence,
  type Suggestion,
} from "@/lib/requirements/suggestions";
import { partnerProfileForPath, partnerProfilePath } from "@/lib/routes";

// The directories that hold the partner types the requirement asks for, filtered to its country and its largest
// occupation (a directory search takes one occupation).
function DirectoryLinks({ lang, requirement, kinds }: { lang: Locale; requirement: Requirement; kinds: PartnerDirectoryKind[] }) {
  const directoryNames = partnersDirectoryMessages(lang).directoryNames;
  const filters = { destination: requirement.countryCode, occupation: requirement.occupations[0]?.code, limit: 20 };
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {kinds.map((kind) => (
        <TextLink key={kind} standalone href={partnerDirectoryPath(lang, kind, filters)}>
          {directoryNames[kind]}
        </TextLink>
      ))}
    </div>
  );
}

function CriteriaList({ heading, label, items }: { heading: string; label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="grid content-start gap-1">
      <p className="text-small font-medium">{heading}</p>
      <ul aria-label={label} className="grid list-disc gap-0.5 ps-5 text-small text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

type CardProps = {
  lang: Locale;
  suggestion: Suggestion;
  connection: ConnectionAccess;
  saved: boolean;
  following: boolean;
  // The partner's invitation to this requirement in any status, which replaces the checkbox (FR-O1 AC12).
  invitation: InvitationStatus | undefined;
  selectable: boolean;
  // The employer of the page, named in the profile link so that Invite on the profile offers it first.
  forSlug: string | undefined;
};

// One suggestion with its reasons (FR-M3 step Explain, AC7): the facts, the criteria met and not met in words, the
// profile and Save partner, and for an owner or admin of an open requirement the checkbox to invite it (step Act), or
// the status of the invitation it already has. No score, rank, plan or word of verification [d1.1].
function SuggestionCard({ lang, suggestion, connection, saved, following, invitation, selectable, forSlug }: CardProps) {
  const t = requirementSuggestionTexts(lang);
  const profilePath = partnerProfilePath(lang, suggestion.slug);
  const { met, notMet } = criteriaLists(suggestion, lang);
  const confirmedAt = latestConfirmation(suggestion);
  return (
    <li className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-6">
      <div className="grid min-w-0 gap-2">
        <div className="grid gap-1">
          <h2 className="text-h2">
            <TextLink href={forSlug ? partnerProfileForPath(lang, suggestion.slug, forSlug) : profilePath} className="break-words">
              {suggestion.displayName}
            </TextLink>
          </h2>
          <p className="text-small text-muted-foreground">{partnerKindText(suggestion, lang)}</p>
        </div>
        <p className="text-body break-words">{suggestionSentence(suggestion, lang)}</p>
        {confirmedAt ? (
          <p className="text-small text-muted-foreground">
            {rich(t.availabilityConfirmed(formatDate(confirmedAt, lang)), {
              time: (chunk) => <time dateTime={confirmedAt}>{chunk}</time>,
            })}
          </p>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <CriteriaList heading={t.criteriaMet} label={t.criteriaMetBy(suggestion.displayName)} items={met} />
          <CriteriaList heading={t.criteriaNotMet} label={t.criteriaNotMetBy(suggestion.displayName)} items={notMet} />
        </div>
      </div>
      {hasConnectionActions(connection) || invitation || selectable ? (
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {invitation ? (
            <InvitationStatusBadge lang={lang} status={invitation} view="employer" />
          ) : selectable ? (
            <InviteCheckbox partnerId={suggestion.organizationId} name={suggestion.displayName} />
          ) : null}
          <ConnectionActions
            lang={lang}
            organizationId={suggestion.organizationId}
            name={suggestion.displayName}
            access={connection}
            saved={saved}
            following={following}
            next={profilePath}
          />
        </div>
      ) : null}
    </li>
  );
}

type PartnerSuggestionsProps = {
  lang: Locale;
  // The employer whose page this is: Save partner saves for it.
  organizationId: string;
  requirement: Requirement;
  suggestions: Suggestion[];
  more: boolean;
  // The invitations of the requirement by partner, and for an owner or admin of an open requirement what inviting
  // needs; null while the requirement takes no invitations or the viewer may not invite.
  invitations: Record<string, InvitationStatus>;
  invite: { slug: string; billingHref: string; usage: InvitationUsage } | null;
};

// The suggested partners of a requirement (FR-M3 steps Select to Explain, AC7, AC10, AC11): the count in a polite live
// region, the cards, the directories when more partners fit, and an empty state that leads to the directories.
export async function PartnerSuggestions({ lang, organizationId, requirement, suggestions, more, invitations, invite }: PartnerSuggestionsProps) {
  const kinds: PartnerDirectoryKind[] =
    requirement.partnerNeed === "both" ? ["recruitment", "staffing"] : requirement.partnerNeed === "staffing" ? ["staffing"] : ["recruitment"];
  const countries = [{ code: requirement.countryCode, name: requirement.country }, ...requirement.destinations];
  const t = requirementSuggestionTexts(lang);

  if (suggestions.length === 0) {
    return (
      <div role="status">
        <EmptyState
          title={noSuggestionsText(requirement.partnerNeed, countries, lang)}
          description={t.emptyDescription}
        >
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <TextLink standalone href={partnerDirectoryPath(lang, "recruitment")}>
              {t.recruitmentPartners}
            </TextLink>
            <TextLink standalone href={partnerDirectoryPath(lang, "staffing")}>
              {t.staffingPartners}
            </TextLink>
          </div>
        </EmptyState>
      </div>
    );
  }

  const connections = await getConnectionStates(
    suggestions.map((suggestion) => ({ id: suggestion.organizationId, type: suggestion.organizationType })),
    organizationId,
  );
  const list = (
    <ul className="animate-stagger divide-y border-y" aria-label={t.suggestedPartners}>
      {suggestions.map((suggestion) => (
        <SuggestionCard
          key={suggestion.organizationId}
          lang={lang}
          suggestion={suggestion}
          connection={connections.access.get(suggestion.organizationId) ?? { kind: "none" }}
          saved={connections.saved.has(suggestion.organizationId)}
          following={connections.followed.has(suggestion.organizationId)}
          invitation={invitations[suggestion.organizationId]}
          selectable={invite !== null}
          forSlug={invite?.slug}
        />
      ))}
    </ul>
  );
  return (
    <div className="grid gap-4">
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {suggestionCountText(suggestions.length, more, lang)}
      </p>
      {invite ? (
        <InviteSelection
          organizationId={organizationId}
          slug={invite.slug}
          requirementId={requirement.id}
          billingHref={invite.billingHref}
          usage={invite.usage}
          names={Object.fromEntries(suggestions.map((suggestion) => [suggestion.organizationId, suggestion.displayName]))}
        >
          {list}
        </InviteSelection>
      ) : (
        list
      )}
      {more ? <DirectoryLinks lang={lang} requirement={requirement} kinds={kinds} /> : null}
    </div>
  );
}
