import { TextLink } from "@/components/forms/text-link";
import type { JobOrder } from "@/lib/dal/job-orders";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { jobOrderMessages } from "@/lib/i18n/messages/network/job-orders";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { reasonOf, responsesText } from "@/lib/job-orders/presentation";
import { formatSalary } from "@/lib/jobs/presentation";
import { monthsText, workersText, yearsText } from "@/lib/requirements/presentation";

type Names = { countries: Map<string, string>; industries: Map<string, string> };

function dateOf(value: string, lang: Locale): React.ReactNode {
  return <time dateTime={value}>{formatDate(value, lang)}</time>;
}

// A job order as get_job_order returns it to this partner, and nothing more (NFR-S11): every field of an eligible
// partner's job order, or the destination, the size and why for a partner that sees only the title (FR-N1 AC2, AC3).
export function JobOrderView({
  order,
  names,
  context,
}: {
  order: JobOrder;
  names: Names;
  context: { lang: Locale; slug: string; canManage: boolean };
}) {
  const { lang } = context;
  const t = jobOrderMessages(lang).view;
  const country = names.countries.get(order.countryCode) ?? order.countryCode;
  if (!order.eligible) {
    return (
      <section aria-labelledby="job-order-title-only-heading" className="grid gap-4">
        <h2 id="job-order-title-only-heading" className="text-h2">
          {t.titleOnly}
        </h2>
        <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
          <div className="grid content-start gap-0.5 bg-card p-card">
            <dt className="text-small text-muted-foreground">{t.destination}</dt>
            <dd className="font-medium break-words">{country}</dd>
          </div>
          <div className="grid content-start gap-0.5 bg-card p-card">
            <dt className="text-small text-muted-foreground">{t.numberOfWorkers}</dt>
            <dd className="font-medium">{workersText(order.workersNeeded, lang)}</dd>
          </div>
        </dl>
        <ul className="grid gap-2 text-body">
          {order.reasons.map((reason) => {
            const { text, action } = reasonOf(reason, { ...context, country });
            return (
              <li key={reason}>
                {text} {action ? <TextLink href={action.href}>{action.label}</TextLink> : null}
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  const destinations = order.countries.map((code) => names.countries.get(code) ?? code).join(", ");
  const responses = responsesText(order.responseCount, order.responsesFewerThan, lang);
  const fields = jobFieldMessages(lang);
  const yesNo = (value: boolean | null) => (value ? t.yes : t.no);
  const details: (readonly [string, React.ReactNode])[] = [
    [t.numberOfWorkers, workersText(order.workersNeeded, lang)],
    [t.destination, order.cityRegion ? `${order.cityRegion}, ${country}` : country],
    ...(order.countries.length > 1 ? [[t.allDestinationCountries, destinations] as const] : []),
    [t.industry, order.industryCode ? (names.industries.get(order.industryCode) ?? order.industryCode) : t.notStated],
    [t.startDate, order.startDate ? dateOf(order.startDate, lang) : t.notStated],
    [t.projectDuration, order.durationMonths === null ? t.permanent : monthsText(order.durationMonths, lang)],
    [t.employmentType, order.employmentType ? fields.employmentTypes[order.employmentType] : t.notStated],
    [t.experience, order.experienceYears === null ? t.notStated : yearsText(order.experienceYears, lang)],
    [t.salary, formatSalary(order, lang) ?? t.notStated],
    [t.accommodation, yesNo(order.accommodation)],
    [t.workPermit, yesNo(order.workPermitSupport)],
    [t.visa, yesNo(order.visaSupport)],
    [t.recruitment, order.recruitmentPreference ? fields.recruitment[order.recruitmentPreference] : t.notStated],
    [t.partners, order.partnerNeed ? requirementLabels(lang).partnerNeeds[order.partnerNeed] : t.notStated],
    ...(order.publishedOn ? [[t.publishedOn, dateOf(order.publishedOn, lang)] as const] : []),
    ...(order.closesOn ? [[t.openUntil, dateOf(order.closesOn, lang)] as const] : []),
    ...(responses ? [[t.responses, responses] as const] : []),
  ];

  return (
    <div className="grid content-start gap-10">
      <section aria-labelledby="job-order-occupations-heading" className="grid gap-3">
        <h2 id="job-order-occupations-heading" className="text-h2">
          {t.occupations}
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-xl border bg-border">
          {order.occupations.map((occupation) => (
            <li key={occupation.code} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 bg-card p-card">
              <span className="font-medium break-words">
                {occupation.code} · {occupation.name}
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

      {order.skills ? (
        <section aria-labelledby="job-order-skills-heading" className="grid gap-3">
          <h2 id="job-order-skills-heading" className="text-h2">
            {t.skills}
          </h2>
          <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{order.skills}</p>
        </section>
      ) : null}
    </div>
  );
}
