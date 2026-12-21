import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import type { Employer, VacancyDetails } from "@/lib/dal/hiring";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { vacancyMessages } from "@/lib/i18n/messages/company/jobs-vacancy";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { formatRequiredExperience, formatSalary, publicWebsite } from "@/lib/jobs/presentation";
import { cn } from "@/lib/utils";

type VacancyViewProps = {
  job: VacancyDetails;
  employer?: Employer | null;
  // The public company page of the employer while it is on (FR-K5 AC5); without it the name is plain text.
  employerHref?: string | null;
  publishedAt?: string;
  actions?: React.ReactNode;
  lang?: string;
};

// The public layout of a vacancy, shared by the public page and the employer's preview. The employer card, the date
// of publication and the actions come from the pages that own them: a draft has no date, and the actions differ.
export function VacancyView({ job, employer = null, employerHref = null, publishedAt, actions, lang: pageLang }: VacancyViewProps) {
  const lang = asLocale(pageLang);
  const t = vacancyMessages(lang);
  const fields = jobFieldMessages(lang);
  const yesNo = (value: boolean) => (value ? t.yes : t.no);
  const salary = formatSalary(job, lang);
  const experience = formatRequiredExperience(job.requiredExperienceYears, lang);
  const details: (readonly [string, React.ReactNode])[] = [
    [t.occupation, job.occupation],
    [t.industry, job.industry],
    [t.location, `${job.city}, ${job.country}`],
    [t.employmentType, fields.employmentTypes[job.employmentType]],
    ...(experience ? [[t.experience, experience] as const] : []),
    [t.salary, salary ?? t.notStated],
    [t.accommodation, yesNo(job.accommodation)],
    [t.visaSupport, yesNo(job.visaSupport)],
    [t.recruitment, fields.recruitment[job.recruitmentPreference]],
    ...(publishedAt ? [[t.published, <time key="published" dateTime={publishedAt}>{formatDate(publishedAt, lang)}</time>] as const] : []),
  ];
  const website = publicWebsite(employer?.website ?? null);

  return (
    <div className="@container">
      <article className={cn("grid gap-8", actions && "@4xl:grid-cols-[minmax(0,1fr)_20rem] @4xl:gap-x-12")}>
        <PageHeader title={job.title} className="animate-rise gap-3 @4xl:col-start-1">
          <p aria-hidden className="text-body break-words text-muted-foreground">
            {[employer?.displayName, `${job.city}, ${job.country}`, fields.employmentTypes[job.employmentType]].filter(Boolean).join(" · ")}
          </p>
        </PageHeader>

        {actions ? (
          <div className="@4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
            <Card elevated padding="lg" className="animate-rise gap-4 @4xl:sticky @4xl:top-8">
              <div className="grid gap-0.5">
                <p className="text-small text-muted-foreground">{t.salary}</p>
                <p className={salary ? "text-h2 tabular-nums" : "text-body"}>{salary ?? t.notStated}</p>
              </div>
              <div className="border-t pt-4">{actions}</div>
            </Card>
          </div>
        ) : null}

        <div className="grid content-start gap-10 @4xl:col-start-1">
          <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 sm:[&>:last-child:nth-child(odd)]:col-span-2">
            {details.map(([term, value]) => (
              <div key={term} className="grid content-start gap-0.5 bg-card p-card">
                <dt className="text-small text-muted-foreground">{term}</dt>
                <dd className="font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="job-description-heading" className="grid gap-3">
            <h2 id="job-description-heading" className="text-h2">
              {t.description}
            </h2>
            <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{job.description}</p>
          </section>

          {employer ? (
            <Card as="section" aria-labelledby="job-employer-heading" padding="lg" className="gap-2">
              <h2 id="job-employer-heading" className="text-h2">
                {employerHref ? (
                  <TextLink href={employerHref} className="break-words">
                    {employer.displayName}
                  </TextLink>
                ) : (
                  employer.displayName
                )}
              </h2>
              <p className="text-body text-muted-foreground">{t.basedIn(employer.country)}</p>
              {employer.industry ? <p className="text-body text-muted-foreground">{t.industryOf(employer.industry)}</p> : null}
              {employer.description ? <p className="max-w-[65ch] leading-7 break-words whitespace-pre-wrap">{employer.description}</p> : null}
              {website ? (
                <TextLink
                  standalone
                  href={website.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  prefetch={false}
                  className="break-all"
                >
                  <span dir="ltr">{website.label}</span>
                  <span className="sr-only"> {formsMessages(lang).opensInNewTab}</span>
                </TextLink>
              ) : null}
            </Card>
          ) : null}
        </div>
      </article>
    </div>
  );
}
