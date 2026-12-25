import { countryName, industryName } from "@/lib/corridors/presentation";
import type { Requirement } from "@/lib/dal/requirements";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { requirementStatusTexts } from "@/lib/i18n/messages/network/requirement-status";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { formatSalary } from "@/lib/jobs/presentation";
import { monthsText, workersText, yearsText } from "@/lib/requirements/presentation";

// The fields of a requirement as its organisation reads them (FR-M1 AC1): the same facts as the form, in its order.
export function RequirementView({ lang, requirement }: { lang: Locale; requirement: Requirement }) {
  const t = requirementDetailTexts(lang).view;
  const fields = jobFieldMessages(lang);
  const yesNo = (value: boolean) => (value ? t.yes : t.no);
  const details: (readonly [string, React.ReactNode])[] = [
    [t.numberOfWorkers, workersText(requirement.workersNeeded, lang)],
    [t.location, `${requirement.cityRegion}, ${countryName(requirement.countryCode, requirement.country, lang)}`],
    ...(requirement.destinations.length > 0
      ? [[t.furtherDestinations, requirement.destinations.map((item) => countryName(item.code, item.name, lang)).join(", ")] as const]
      : []),
    [t.industry, industryName(requirement.industryCode, requirement.industry, lang)],
    [t.startDate, <time key="start" dateTime={requirement.startDate}>{formatDate(requirement.startDate, lang)}</time>],
    [t.projectDuration, requirement.durationMonths === null ? t.permanent : monthsText(requirement.durationMonths, lang)],
    [t.employmentType, fields.employmentTypes[requirement.employmentType]],
    [t.experience, requirement.experienceYears === null ? t.notStated : yearsText(requirement.experienceYears, lang)],
    [t.salary, formatSalary(requirement, lang) ?? t.notStated],
    [t.accommodation, yesNo(requirement.accommodation)],
    [t.workPermit, yesNo(requirement.workPermitSupport)],
    [t.visa, yesNo(requirement.visaSupport)],
    [t.recruitment, fields.recruitment[requirement.recruitmentPreference]],
    [t.partners, requirementLabels(lang).partnerNeeds[requirement.partnerNeed]],
  ];
  if (requirement.visibility) {
    details.push([
      t.whoCanSeeIt,
      requirement.visibility === "job_order_marketplace"
        ? requirement.showIdentity
          ? t.marketplaceWithName
          : t.marketplaceWithoutName
        : requirementStatusTexts(lang).visibility.private,
    ]);
  }
  if (requirement.publishedAt) {
    details.push([t.publishedOn, <time key="published" dateTime={requirement.publishedAt}>{formatDate(requirement.publishedAt, lang)}</time>]);
  }

  return (
    <div className="grid content-start gap-10">
      <section aria-labelledby="requirement-occupations-heading" className="grid gap-3">
        <h2 id="requirement-occupations-heading" className="text-h2">
          {t.occupations}
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-xl border bg-border">
          {requirement.occupations.map((occupation) => (
            <li key={occupation.code} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 bg-card p-card">
              <span className="font-medium break-words">
                {occupation.code} · {occupation.label}
              </span>
              <span className="tabular-nums text-muted-foreground">{workersText(occupation.quantity, lang)}</span>
            </li>
          ))}
        </ul>
      </section>

      <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 sm:[&>:last-child:nth-child(odd)]:col-span-2">
        {details.map(([term, value]) => (
          <div key={term} className="grid content-start gap-0.5 bg-card p-card">
            <dt className="text-small text-muted-foreground">{term}</dt>
            <dd className="font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>

      {requirement.skills ? (
        <section aria-labelledby="requirement-skills-heading" className="grid gap-3">
          <h2 id="requirement-skills-heading" className="text-h2">
            {t.skills}
          </h2>
          <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{requirement.skills}</p>
        </section>
      ) : null}
    </div>
  );
}
