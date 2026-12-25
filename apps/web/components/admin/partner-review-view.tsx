import { notFound } from "next/navigation";
import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { PartnerDecisionControls, ReviewChecklist } from "@/components/admin/partner-decision";
import { PartnerEvidenceButton } from "@/components/admin/partner-evidence-button";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { DetailList } from "@/components/layout/detail-list";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getPartnerReviewDetail, type PartnerReviewDetail } from "@/lib/dal/admin-partner-reviews";
import { getCountries, getIndustries, getLanguages, type ReferenceItem } from "@/lib/dal/reference";
import { formatDate, formatDateTime } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { rich } from "@/lib/i18n/rich";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { partnerReviewsMessages } from "@/lib/i18n/messages/admin/partner-reviews";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { adminPath } from "@/lib/routes";
import type { PlatformRole } from "@/lib/validation/admin";
import { awaitingReview, reviewOverdue } from "@/lib/validation/partner-review";

// The names of the codes in the order of the list, which is sorted in the page's language.
const namesOf = (items: readonly ReferenceItem[], codes: readonly string[]) => items.filter(({ code }) => codes.includes(code)).map(({ name }) => name);

type LicencesProps = { lang: Locale; review: PartnerReviewDetail; canOpen: boolean; countryName: ReadonlyMap<string, string> };

function Licences({ lang, review, canOpen, countryName }: LicencesProps) {
  const t = partnerReviewsMessages(lang);
  if (review.licences.length === 0) {
    return <p className="text-body">{t.licencesNone}</p>;
  }
  return (
    <ResultsTable caption={t.licences} columns={[t.columns.country, t.licenceColumns.authority, t.licenceColumns.validUntil, t.licenceColumns.evidence]}>
      {review.licences.map((licence) => (
        <tr key={licence.id}>
          <td className={cell}>{countryName.get(licence.country) ?? licence.country}</td>
          <td className={`${cell} break-words`}>
            {licence.issuingAuthority}
            <span dir="ltr" className="block font-mono text-small">
              {licence.licenceNumber}
            </span>
          </td>
          <td className={cell}>
            {formatDate(licence.validUntil, lang)}
            {licence.status === "expired" ? (
              <StatusBadge status="danger" className="mt-1 block w-fit">
                {t.expired}
              </StatusBadge>
            ) : null}
          </td>
          <td className={cell}>
            {licence.evidence === null ? (
              t.noFile
            ) : licence.evidence.status === "clean" || licence.evidence.status === "skipped" ? (
              canOpen ? (
                <PartnerEvidenceButton licenceId={licence.id} country={countryName.get(licence.country) ?? licence.country} />
              ) : (
                t.fileReceivedReviewersOpen
              )
            ) : (
              t.evidenceStatuses[licence.evidence.status]
            )}
          </td>
        </tr>
      ))}
    </ResultsTable>
  );
}

type PartnerReviewViewProps = { lang: string; id: string; roles: readonly PlatformRole[] };

// What a reviewer checks before deciding (FR-J4 AC2): the company and its identifier, the organisations that name the same
// identifier, where it serves, what it offers, its licences with their evidence, its commitment and the decisions so far.
// No worker data and no member contact details other than the owner's email. Trust & Safety decide; the two other roles
// read.
export async function PartnerReviewView({ lang: page, id, roles }: PartnerReviewViewProps) {
  const lang = asLocale(page);
  const [review, countries, industries, languages] = await Promise.all([
    getPartnerReviewDetail(id),
    getCountries(lang),
    getIndustries(lang),
    getLanguages(lang),
  ]);
  if (!review) notFound();
  const t = partnerReviewsMessages(lang);
  const types = formsMessages(lang).organizationTypes;
  const steps = partnerReviewMessages(lang).infoSteps;
  const identifierKinds: Partial<Record<string, string>> = t.identifierKinds;
  const countryName = new Map(countries.map(({ code, name }) => [code, name]));
  const listed = (items: readonly string[]) => (items.length > 0 ? items.join(", ") : t.noneChosen);
  const canDecide = roles.includes("trust_safety");
  const canOpenEvidence = roles.includes("trust_safety") || roles.includes("verification_reviewer");
  const canOpenOrganizations = roles.includes("trust_safety") || roles.includes("admin");
  const now = new Date();

  return (
    <div className="grid gap-page">
      <PageHeader title={review.displayName}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={awaitingReview(review.status) ? "warning" : "neutral"}>{t.reviewStatuses[review.status]}</StatusBadge>
          {review.organizationStatus === "active" ? null : <AccountStatusBadge status={review.organizationStatus} lang={lang} />}
        </div>
        <TextLink standalone href={adminPath(lang, "partners")}>
          {t.backToQueue}
        </TextLink>
      </PageHeader>

      <Section id="company" title={t.company}>
        <DetailList
          items={[
            { label: t.fields.legalName, value: review.legalName },
            { label: t.fields.displayName, value: review.displayName },
            { label: t.columns.type, value: types[review.type] },
            {
              label: t.columns.identifier,
              value: (
                <>
                  {review.identifier ? (
                    <span dir="ltr" className="font-mono">
                      {review.identifier}
                    </span>
                  ) : (
                    <span className="font-mono">{t.none}</span>
                  )}
                  {review.identifierKind ? (
                    <span className="block text-small text-muted-foreground">
                      {identifierKinds[review.identifierKind] ?? review.identifierKind}
                    </span>
                  ) : null}
                </>
              ),
            },
            { label: t.columns.country, value: countryName.get(review.country) ?? review.country },
            { label: t.fields.industry, value: industries.find(({ code }) => code === review.industryCode)?.name ?? t.noneGiven },
            {
              label: t.columns.website,
              value: review.website ? (
                <TextLink href={review.website} target="_blank" rel="noopener noreferrer">
                  <span dir="ltr">{review.website}</span>
                  <span className="sr-only"> {formsMessages(lang).opensInNewTab}</span>
                </TextLink>
              ) : (
                t.noneGiven
              ),
            },
            { label: t.fields.description, value: review.description ? <p className="whitespace-pre-line">{review.description}</p> : t.noneGiven },
            { label: t.fields.ownerEmail, value: review.ownerEmail ? <span dir="ltr">{review.ownerEmail}</span> : t.noOwner },
            { label: t.fields.created, value: formatDateTime(review.createdAt, lang) },
            { label: t.fields.submitted, value: review.submittedAt ? formatDateTime(review.submittedAt, lang) : t.notSubmitted },
            ...(review.dueAt
              ? [
                  {
                    label: t.columns.target,
                    value: (
                      <>
                        {formatDateTime(review.dueAt, lang)}{" "}
                        {reviewOverdue(review.dueAt, now) ? <StatusBadge status="danger">{t.overdue}</StatusBadge> : null}
                      </>
                    ),
                  },
                ]
              : []),
            ...(review.listedAt ? [{ label: t.fields.firstListed, value: formatDateTime(review.listedAt, lang) }] : []),
          ]}
        />
      </Section>

      <Section id="identifier-links" title={t.sameIdentifier} description={t.sameIdentifierDescription}>
        {review.links.length === 0 ? (
          <p className="text-body">{t.noLinks}</p>
        ) : (
          <ul role="list" className="grid gap-2">
            {review.links.map((link) => (
              <li key={link.id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {canOpenOrganizations ? (
                  <TextLink href={adminPath(lang, `organizations/${link.id}`)}>{link.legalName}</TextLink>
                ) : (
                  <span className="font-medium">{link.legalName}</span>
                )}
                <span className="text-muted-foreground">{types[link.type]}</span>
                {link.sameType ? <StatusBadge status="warning">{t.sameType}</StatusBadge> : null}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="workforce" title={t.workforce}>
        <DetailList
          items={[
            { label: t.fields.sourcesFrom, value: listed(namesOf(countries, review.sourcesFrom)) },
            {
              label: review.type === "staffing_company" ? t.fields.suppliesFor : t.fields.recruitsFor,
              value: listed(namesOf(countries, review.servesMarkets)),
            },
            { label: t.fields.occupations, value: listed(review.occupations) },
            { label: t.fields.industries, value: listed(namesOf(industries, review.industries)) },
            { label: t.fields.languages, value: listed(namesOf(languages, review.languages)) },
            { label: t.fields.recruitmentType, value: review.recruitmentType ? t.recruitmentTypes[review.recruitmentType] : t.notChosen },
            { label: t.fields.services, value: listed(review.serviceTypes.map((service) => t.services[service])) },
            { label: t.fields.size, value: review.sizeBand ? t.sizeBands[review.sizeBand] : t.notGiven },
            { label: t.fields.founded, value: review.foundedYear ? String(review.foundedYear) : t.notGiven },
          ]}
        />
      </Section>

      <Section id="licences" title={t.licences} description={t.licencesDescription}>
        <Licences lang={lang} review={review} canOpen={canOpenEvidence} countryName={countryName} />
      </Section>

      <Section id="commitment" title={steps.commitments}>
        <p className="text-body">
          {review.commitment.current
            ? review.commitment.currentVersion !== null
              ? t.commitmentCurrent(review.commitment.currentVersion)
              : t.commitmentCurrentDraft
            : review.commitment.acceptedVersion !== null
              ? t.commitmentOld(review.commitment.acceptedVersion)
              : t.commitmentNone}
        </p>
      </Section>

      <Section id="decision" title={t.decision} description={t.decisionDescription}>
        {awaitingReview(review.status) && canDecide ? (
          <PartnerDecisionControls lang={lang} organizationId={review.id} companyName={review.legalName} />
        ) : (
          <>
            <ReviewChecklist lang={lang} />
            <Notice tone="info" role="status">
              {awaitingReview(review.status) ? t.readOnly : t.notWaiting[review.status]}
            </Notice>
          </>
        )}
      </Section>

      <Section id="history" title={t.history}>
        {review.decisions.length === 0 ? (
          <p className="text-body">{t.noDecision}</p>
        ) : (
          <ol role="list" className="grid gap-4">
            {review.decisions.map((decision) => {
              const decidedAt = formatDateTime(decision.decidedAt, lang);
              const time = (chunk: string) => <time dateTime={decision.decidedAt}>{chunk}</time>;
              return (
                <li key={decision.id} className="grid gap-1 border-b pb-4 last:border-b-0 last:pb-0">
                  <p className="font-medium">
                    {decision.infoStep
                      ? t.decisionWithStep(t.decisions[decision.decision], steps[decision.infoStep])
                      : t.decisions[decision.decision]}
                  </p>
                  <p className="text-small text-muted-foreground">
                    {decision.decidedByEmail
                      ? rich(t.decidedBy(decidedAt, decision.decidedByEmail), { time, email: (chunk) => <span dir="ltr">{chunk}</span> })
                      : time(decidedAt)}
                  </p>
                  <p className="whitespace-pre-line break-words">{decision.reason}</p>
                </li>
              );
            })}
          </ol>
        )}
      </Section>
    </div>
  );
}
