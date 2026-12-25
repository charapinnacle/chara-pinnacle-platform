import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { CreateVacanciesButton } from "@/components/requirements/create-vacancies-button";
import type { RequirementVacancy } from "@/lib/dal/requirements";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { jobStatusText, jobStatusTone } from "@/lib/jobs/presentation";
import { jobPath } from "@/lib/routes";
import type { RequirementTarget } from "@/lib/validation/requirement-status-input";

type RequirementVacanciesProps = {
  lang: Locale;
  slug: string;
  target: RequirementTarget;
  // null when the list could not be read: the page stays up and offers no copy, since it cannot ask first.
  vacancies: RequirementVacancy[] | null;
  occupations: number;
  canCreate: boolean;
  // An anonymous job order (marketplace without the company name): a published vacancy shows the name (NFR-S11).
  anonymous: boolean;
};

// The vacancies for direct applications of a requirement (FR-M1 step Next steps, AC9, AC10; decision 3.1): candidates do
// not apply to a requirement, so an owner or admin copies an open one into draft vacancies, one per occupation, and
// publishes each. Members see the linked vacancies.
export function RequirementVacancies({ lang, slug, target, vacancies, occupations, canCreate, anonymous }: RequirementVacanciesProps) {
  if (!canCreate && vacancies !== null && vacancies.length === 0) return null;
  const t = requirementDetailTexts(lang).vacancies;
  return (
    <section aria-labelledby="requirement-vacancies-heading" className="grid gap-3">
      <h2 id="requirement-vacancies-heading" className="text-h2">
        {t.heading}
      </h2>
      {vacancies === null ? (
        <Notice tone="warning" role="status">
          {t.loadFailed}
        </Notice>
      ) : (
        <>
          <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
            {canCreate ? t.introCreate : t.introCreated}
          </p>
          {anonymous ? (
            <Notice tone="warning" role="status">
              {t.anonymous}
            </Notice>
          ) : null}
          {vacancies.length > 0 ? (
            <ul className="grid gap-px overflow-hidden rounded-xl border bg-border" aria-label={t.list}>
              {vacancies.map((vacancy) => (
                <li key={vacancy.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-card p-card">
                  <TextLink href={jobPath(lang, slug, vacancy.id)} className="break-words">
                    {vacancy.title}
                  </TextLink>
                  <StatusBadge status={jobStatusTone(vacancy.status, vacancy.moderationState)}>
                    {jobStatusText(vacancy.status, vacancy.moderationState, lang)}
                  </StatusBadge>
                  <span className="text-small text-muted-foreground">{t.created(formatDate(vacancy.createdAt, lang))}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-small text-muted-foreground">{t.none}</p>
          )}
          {canCreate ? <CreateVacanciesButton slug={slug} target={target} linked={vacancies.length} occupations={occupations} /> : null}
        </>
      )}
    </section>
  );
}
