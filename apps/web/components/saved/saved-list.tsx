"use client";

import { Bookmark } from "lucide-react";
import { useOptimistic } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { useActionCall } from "@/components/feedback/use-action-call";
import { Card, CardFooter } from "@/components/layout/card";
import { setSavedJob } from "@/lib/actions/saved-jobs";
import type { ApplicationState } from "@/lib/dal/applications";
import type { SavedJob } from "@/lib/dal/saved-jobs";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { savedMessages } from "@/lib/i18n/messages/worker/saved";
import { rich } from "@/lib/i18n/rich";
import { SAVED_HEADING_ID } from "@/lib/jobs/saved";
import { applicationPath, applyPath } from "@/lib/routes";

type SavedRowProps = { job: SavedJob; lang: string; applied: ApplicationState | null; onRemove: (id: string) => void };

function SavedRow({ job, lang, applied, onRemove }: SavedRowProps) {
  const t = savedMessages(lang);
  const { pending, run } = useActionCall(t.notRemoved);
  const open = job.available && job.status === "open";
  const title = job.available ? job.title : null;

  function unsave() {
    run(async () => {
      // The row about to leave would take the focus with it.
      document.getElementById(SAVED_HEADING_ID)?.focus();
      onRemove(job.id);
      return setSavedJob(job.id, false);
    }, t.removed);
  }

  return (
    <Card as="li" className="gap-2">
      {job.available ? (
        <>
          <h2 className="text-h2">
            {open ? (
              <TextLink href={`/${lang}/jobs/${job.id}`} className="break-words">
                {job.title}
              </TextLink>
            ) : (
              <span className="break-words">{job.title}</span>
            )}
          </h2>
          <p className="font-medium break-words">{job.employerName}</p>
          <p>
            <StatusBadge status={open ? "success" : "neutral"}>{open ? t.open : t.noLongerOpen}</StatusBadge>
            {applied ? (
              <StatusBadge status="info" className="ms-2">
                {t.applied}
              </StatusBadge>
            ) : null}
          </p>
        </>
      ) : (
        <h2 className="text-h2">{t.unavailable}</h2>
      )}
      <p className="text-small text-muted-foreground">
        {rich(t.savedOn(formatDate(job.savedAt, asLocale(lang))), { time: (chunk) => <time dateTime={job.savedAt}>{chunk}</time> })}
      </p>
      <CardFooter>
        {applied ? (
          <TextLink standalone href={applicationPath(lang, applied.id)}>
            {rich(t.viewApplication(title ?? ""), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
          </TextLink>
        ) : open ? (
          <TextLink standalone href={applyPath(lang, job.id)}>
            {rich(t.quickApply(title ?? ""), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
          </TextLink>
        ) : null}
        <FormButton type="button" variant="secondary" className="w-auto" busy={pending} onClick={unsave}>
          {rich(t.unsave(title ?? t.noLongerAvailable), { sr: (chunk) => <span className="sr-only normal-case">{chunk}</span> })}
        </FormButton>
      </CardFooter>
    </Card>
  );
}

type SavedListProps = {
  lang: string;
  jobs: SavedJob[];
  // The non-withdrawn application of the candidate for each vacancy, by vacancy id.
  applications: Record<string, ApplicationState>;
  nextHref: string | null;
  firstHref: string | null;
};

export function SavedList({ lang, jobs, applications, nextHref, firstHref }: SavedListProps) {
  const t = savedMessages(lang);
  const [visible, removeRow] = useOptimistic(jobs, (current, id: string) => current.filter((job) => job.id !== id));

  if (visible.length === 0) {
    return firstHref ? (
      <EmptyState icon={Bookmark} title={t.noMoreOnPage}>
        <TextLink standalone href={firstHref}>
          {t.backToFirstPage}
        </TextLink>
      </EmptyState>
    ) : (
      <EmptyState icon={Bookmark} title={t.emptyTitle} description={t.emptyDescription}>
        <TextLink standalone href={`/${lang}/jobs`}>
          {t.findJobs}
        </TextLink>
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-4">
      <ul className="grid gap-3">
        {visible.map((job) => (
          <SavedRow key={job.id} job={job} lang={lang} applied={applications[job.id] ?? null} onRemove={removeRow} />
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6">
        {nextHref ? (
          <TextLink standalone href={nextHref}>
            {t.nextPage}
          </TextLink>
        ) : null}
        {firstHref ? (
          <TextLink standalone href={firstHref}>
            {t.backToFirstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}
