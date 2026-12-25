import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { Notice } from "@/components/forms/notice";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { CommitmentGate } from "@/components/organization/commitment-gate";
import { ResponseStatusBadge } from "@/components/responses/response-status";
import type { OrganizationType, UsagePrompt } from "@/lib/billing/limits";
import { jobOrderReasons, type JobOrderReason } from "@/lib/dal/job-orders";
import type { ResponseEligibility } from "@/lib/dal/responses";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { responseEligibilityMessages } from "@/lib/i18n/messages/network/response-eligibility";
import { reasonOf } from "@/lib/job-orders/presentation";
import { billingPath, responsePath, workforceProfilePath } from "@/lib/routes";
import type { CommitmentBlock } from "@/lib/validation/commitment";

type EligibilityPanelProps = {
  lang: Locale;
  slug: string;
  // canManage: an owner or admin (plan, licences); owner: the one who accepts the commitment.
  organization: { id: string; type: OrganizationType; canManage: boolean; owner: boolean };
  eligibility: ResponseEligibility;
  countryName: (code: string) => string;
  // The requirement's main destination by name, for a served country the partner misses.
  destinationName: string;
  // The response form of this requirement: from the job order page or from the invitation page.
  respondHref: string;
  // The upgrade prompt of the monthly limit, read by the page when that is the refusal.
  limitPrompt: UsagePrompt | null;
  // The commitment as the owner accepts it, read by the page when that is the refusal.
  commitment: CommitmentBlock | null;
};

function isJobOrderReason(detail: string | null): detail is JobOrderReason {
  return jobOrderReasons.some((reason) => reason === detail);
}

// Whether the partner can respond now, and the missing condition by name when it cannot (FR-N2 step Check, AC1, AC4;
// FR-J2 AC10): the month's use and Respond; the monthly limit with the upgrade prompt (V13); the employer-pays commitment
// with the way to accept it; the plan; the licence a destination needs; a served country or occupation; a job order that
// is not open. Once the partner responded, its response and status instead (one response per job order).
export function EligibilityPanel(props: EligibilityPanelProps) {
  const { eligibility } = props;
  const { used, limit, applies } = eligibility;
  const t = responseEligibilityMessages(props.lang);
  return (
    <section aria-labelledby="eligibility-heading" className="grid gap-3 rounded-xl border bg-card p-card">
      <h2 id="eligibility-heading" className="text-h2">
        {t.heading}
      </h2>
      <PanelBody {...props} usage={applies && limit !== null ? t.canRespondUsage(used, limit) : null} />
    </section>
  );
}

function PanelBody({
  lang,
  slug,
  organization,
  eligibility,
  countryName,
  destinationName,
  respondHref,
  limitPrompt,
  commitment,
  usage,
}: EligibilityPanelProps & { usage: string | null }) {
  const t = responseEligibilityMessages(lang);
  const { refusal, detail, responseId, responseStatus } = eligibility;
  if (responseId && responseStatus) {
    return (
      <>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body">
          {t.responded} <ResponseStatusBadge lang={lang} status={responseStatus} view="partner" />
        </p>
        <p>
          <TextLink standalone href={responsePath(lang, slug, responseId)}>
            {t.seeResponse}
          </TextLink>
        </p>
      </>
    );
  }
  if (eligibility.canRespond) {
    return (
      <>
        <p className="text-body font-medium">{usage ?? t.canRespond}</p>
        {eligibility.maxCapacity !== null ? (
          <p className="text-small text-muted-foreground">{t.offerUpTo(eligibility.maxCapacity)}</p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <LinkButton href={respondHref} size="default">
            {t.respond}
          </LinkButton>
        </div>
      </>
    );
  }
  switch (refusal) {
    case "CHARA_LIMIT_REACHED":
      return (
        <Notice tone="warning" role="status">
          <p className="font-medium">{t.usedThisMonth(eligibility.used, eligibility.limit ?? eligibility.used)}</p>
          {limitPrompt ? (
            <UpgradePrompt
              organizationId={organization.id}
              organizationType={organization.type}
              prompt={limitPrompt}
              billingHref={billingPath(lang, slug)}
              canUpgrade={organization.canManage}
            />
          ) : eligibility.resetsAt ? (
            <p>{t.countRestarts(formatDate(eligibility.resetsAt, lang))}</p>
          ) : null}
        </Notice>
      );
    // Only the owner accepts the commitment (FR-J3 AC4, FR-S4 AC7): the owner gets the dialog, everyone else is told who
    // acts; Respond stays in view, disabled, with the reason as its description.
    case "CHARA_CONSENT_REQUIRED":
      return (
        <>
          {commitment ? (
            <CommitmentGate slug={slug} owner={organization.owner} commitment={commitment} reasonId="respond-blocked-reason" lang={lang} />
          ) : (
            <Notice tone="warning" role="status">
              <p id="respond-blocked-reason" className="font-medium">
                {t.commitmentOwner}
              </p>
            </Notice>
          )}
          <div className="flex flex-wrap gap-3">
            <FormButton type="button" className="w-auto" disabled aria-describedby="respond-blocked-reason">
              {t.respond}
            </FormButton>
          </div>
        </>
      );
    case "CHARA_FEATURE_NOT_IN_PLAN":
      return (
        <Notice tone="warning" role="status">
          <p className="font-medium">{t.plan}</p>
          {organization.canManage ? (
            <p className="mt-1">
              <TextLink href={billingPath(lang, slug)}>{t.choosePlan}</TextLink>
            </p>
          ) : (
            <p className="mt-1">{t.ownersChoosePlan}</p>
          )}
        </Notice>
      );
    case "CHARA_LICENCE_REQUIRED":
      return (
        <Notice tone="warning" role="status">
          <p className="font-medium">{t.licence(countryName(detail ?? ""))}</p>
          {organization.canManage ? (
            <p className="mt-1">
              <TextLink href={`${workforceProfilePath(lang, slug)}#licences-heading`}>{t.addLicence}</TextLink>
            </p>
          ) : (
            <p className="mt-1">{t.ownersAddLicences}</p>
          )}
        </Notice>
      );
    case "CHARA_FORBIDDEN":
      if (isJobOrderReason(detail)) {
        const { text, action } = reasonOf(detail, { lang, slug, country: destinationName, canManage: organization.canManage });
        return (
          <Notice tone="warning" role="status">
            <p className="font-medium">{text}</p>
            {action ? (
              <p className="mt-1">
                <TextLink href={action.href}>{action.label}</TextLink>
              </p>
            ) : null}
          </Notice>
        );
      }
      return (
        <Notice tone="info" role="status">
          {t.cannotRespond}
        </Notice>
      );
    case "CHARA_INVALID_STATE":
      return (
        <Notice tone="info" role="status">
          {t.notOpen}
        </Notice>
      );
    default:
      return (
        <Notice tone="info" role="status">
          {t.cannotRespond}
        </Notice>
      );
  }
}
