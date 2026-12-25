import { HiringRuleNotice } from "@/components/applications/hiring-rule-notice";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { ApplyButton } from "@/components/jobs/apply-button";
import { SaveJob } from "@/components/jobs/save-job";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import type { ApplicationState } from "@/lib/dal/applications";
import type { HiringRule } from "@/lib/dal/hiring-rules";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { vacancyMessages } from "@/lib/i18n/messages/company/jobs-vacancy";
import { jobActionMessages } from "@/lib/i18n/messages/public/jobs-actions";
import type { Viewer } from "@/lib/jobs/viewer";
import { applicationPath } from "@/lib/routes";

type VacancyActionsProps = {
  job: { id: string; title: string };
  lang: string;
  viewer: Viewer;
  saved: boolean;
  application: ApplicationState | null;
  // The direct-hiring rule of the candidate's country for the vacancy's, as the apply page shows it (FR-Q5 AC7).
  hiringRule?: HiringRule | null;
};

const noteClassName = "text-small text-muted-foreground";

// The employer's preview of the page: the actions as a candidate will see them, switched off.
export function PreviewActions({ lang }: { lang: Locale }) {
  const actions = jobActionMessages(lang);
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap gap-3">
        <FormButton disabled className="w-auto">
          {actions.applyNow}
        </FormButton>
        <FormButton disabled variant="secondary" className="w-auto">
          {actions.saveJob}
        </FormButton>
      </div>
      <p className={noteClassName}>{vacancyMessages(lang).previewNote}</p>
    </div>
  );
}

// What a candidate can do about applying: Apply now while there is no application or only a withdrawn one (Apply again
// after a withdrawal), or the date and stage of the application with a link to it.
function CandidateApply({ job, lang, next, application }: { job: { id: string; title: string }; lang: Locale; next: string; application: ApplicationState | null }) {
  const t = vacancyMessages(lang);
  if (application && application.status !== "withdrawn") {
    return (
      <div className="grid gap-1">
        <p className="font-medium">
          {t.appliedOn(formatShortDate(application.createdAt, lang), applicationStatusLabel(application.status, lang))}
        </p>
        <TextLink standalone href={applicationPath(lang, application.id)}>
          {t.viewApplication}
        </TextLink>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      {application ? <p className="font-medium">{t.withdrew}</p> : null}
      <ApplyButton
        jobId={job.id}
        title={job.title}
        lang={lang}
        viewer="candidate"
        next={next}
        label={application ? t.applyAgain : jobActionMessages(lang).applyNow}
      />
    </div>
  );
}

// Apply and Save on the public page. A visitor is sent to log in and comes back here; only a candidate can use them, and
// a company user is told so instead of being offered buttons.
export function VacancyActions({ job, lang: pageLang, viewer, saved, application, hiringRule = null }: VacancyActionsProps) {
  const lang = asLocale(pageLang);
  const t = vacancyMessages(lang);
  if (viewer === "company") {
    return <p className={noteClassName}>{t.onlyCandidates}</p>;
  }
  const next = `/${lang}/jobs/${job.id}`;
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center gap-3">
        {viewer === "candidate" ? (
          <CandidateApply job={job} lang={lang} next={next} application={application} />
        ) : (
          <ApplyButton jobId={job.id} title={job.title} lang={lang} viewer={viewer} next={next} />
        )}
        <SaveJob jobId={job.id} title={job.title} viewer={viewer} saved={saved} next={next} lang={lang} />
      </div>
      {viewer === "visitor" ? <p className={noteClassName}>{t.visitorNote}</p> : null}
      {viewer === "candidate" && hiringRule ? <HiringRuleNotice lang={lang} hiringRule={hiringRule} /> : null}
    </div>
  );
}
