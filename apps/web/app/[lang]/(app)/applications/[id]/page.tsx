import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as z from "zod";
import { WithdrawApplication } from "@/components/applications/withdraw-application";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { applicationStatusLabel } from "@/lib/applications/presentation";
import { allowedTargets } from "@/lib/applications/stage-machine";
import { logTrackerView } from "@/lib/applications/tracker-log";
import { getMyApplication, listTimeline } from "@/lib/dal/applications";
import { isReleased } from "@/lib/dal/release";
import { requireCandidate } from "@/lib/dal/session";
import { formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { applicationsMessages } from "@/lib/i18n/messages/worker/applications";
import { applicationsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/applications/[id]">): Promise<Metadata> {
  return { title: applicationsMessages((await params).lang).detail.title, robots: { index: false } };
}

// The candidate's own application: an id that is somebody else's, unknown or not a uuid shows the not-found page.
export default async function ApplicationPage({ params, searchParams }: PageProps<"/[lang]/applications/[id]">) {
  const { lang: raw, id } = await params;
  const lang = asLocale(raw);
  const messages = applicationsMessages(lang);
  const t = messages.detail;
  await requireCandidate(lang);

  const applicationId = z.uuid().safeParse(id);
  if (!applicationId.success) notFound();
  const [application, timeline, messaging] = await Promise.all([
    getMyApplication(applicationId.data),
    listTimeline(applicationId.data),
    isReleased("release_messaging"),
  ]);
  if (!application) notFound();
  logTrackerView("application");
  const existing = (await searchParams).existing === "1";

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <PageHeader
        title={application.jobTitle}
        actions={
          messaging && application.status !== "withdrawn" ? (
            <MessageButton contextType="application" contextId={application.id} slug={null} recipient={application.employerName} />
          ) : undefined
        }
      >
        <p className="text-body font-medium wrap-anywhere">{application.employerName}</p>
        <TextLink standalone href={applicationsPath(lang)}>
          {messages.list.title}
        </TextLink>
      </PageHeader>

      {existing ? (
        <Notice tone="info" role="status">
          {t.alreadyApplied}
        </Notice>
      ) : null}

      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.stage}</dt>
          <dd className="font-medium">{applicationStatusLabel(application.status, lang)}</dd>
        </div>
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.applied}</dt>
          <dd className="font-medium">
            <time dateTime={application.appliedAt}>{formatShortDate(application.appliedAt, lang)}</time>
          </dd>
        </div>
      </dl>

      <section aria-labelledby="next-step-heading" className="grid gap-2">
        <h2 id="next-step-heading" className="text-h2">
          {t.nextHeading}
        </h2>
        <p className="leading-7">{t.nextSteps[application.status]}</p>
        {allowedTargets(application.status, "candidate", { shortlisting: false }).includes("withdrawn") ? (
          <WithdrawApplication
            applicationId={application.id}
            jobTitle={application.jobTitle}
            employerName={application.employerName}
          />
        ) : null}
      </section>

      {application.vacancyIsOpen ? (
        <TextLink standalone href={`/${lang}/jobs/${application.jobId}`}>
          {t.viewVacancy}
        </TextLink>
      ) : null}

      {application.coverNote ? (
        <section aria-labelledby="cover-note-heading" className="grid gap-2">
          <h2 id="cover-note-heading" className="text-h2">
            {t.coverNote}
          </h2>
          <p className="leading-7 wrap-anywhere whitespace-pre-line">{application.coverNote}</p>
        </section>
      ) : null}

      <section aria-labelledby="timeline-heading" className="grid gap-2">
        <h2 id="timeline-heading" className="text-h2">
          {t.timeline}
        </h2>
        <ol className="grid gap-2">
          {timeline.map((event) => (
            <Card as="li" padding="sm" key={`${event.createdAt}-${event.toStatus}`} className="block">
              <p className="font-medium">
                {applicationStatusLabel(event.toStatus, lang)}{" "}
                <time dateTime={event.createdAt} className="font-normal text-muted-foreground">
                  {formatShortDate(event.createdAt, lang)}
                </time>
              </p>
              <p className="text-small text-muted-foreground">{t.actors[event.actorRole]}</p>
              {event.note ? (
                <div className="mt-1 grid gap-0.5">
                  <p className="text-small text-muted-foreground">{t.notes[event.actorRole]}</p>
                  <p className="wrap-anywhere whitespace-pre-line">{event.note}</p>
                </div>
              ) : null}
            </Card>
          ))}
        </ol>
      </section>
    </div>
  );
}
