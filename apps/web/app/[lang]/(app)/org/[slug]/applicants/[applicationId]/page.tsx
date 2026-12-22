import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import * as z from "zod";
import { InternalNotes } from "@/components/applicants/internal-notes";
import { ProfileSnapshot } from "@/components/applicants/profile-snapshot";
import { ReadOnlyButton } from "@/components/applicants/read-only-button";
import { ShortlistingUpgrade } from "@/components/applicants/shortlisting-upgrade";
import { SharedDocuments } from "@/components/applicants/shared-documents";
import { StageChange } from "@/components/applicants/stage-change";
import { Card } from "@/components/layout/card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { ReadOnlyPlanNotice } from "@/components/billing/read-only-plan";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { applicationStatusLabel, formerCandidate } from "@/lib/applications/presentation";
import { allowedTargets } from "@/lib/applications/stage-machine";
import {
  getApplicantProfile,
  isProfileChanged,
  listApplicationNotes,
  listSharedDocuments,
} from "@/lib/dal/applicant-review";
import { getApplicant, listApplicantEvents, markApplicationViewed } from "@/lib/dal/applicants";
import { isSubscriptionEnded } from "@/lib/dal/hiring";
import { getCountries, getLanguages } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { organizationCrumb } from "@/lib/app/navigation";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import { formatDateTime, formatShortDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { applicantPath, applicantReportPath, applicantsPath, billingPath, homePath, jobPath, jobsPath } from "@/lib/routes";
import { todayUtc } from "@/lib/validation/passport";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/applicants/[applicationId]">): Promise<Metadata> {
  return { title: applicantsMessages((await params).lang).applicantTitle, robots: { index: false } };
}

const notesCursorSchema = z.string().regex(/^[0-9]{1,15}$/).transform(Number);

// The first open by a member is the system's move from Applied to Viewed, made before the page is read so that it shows the
// stage the candidate sees. An application of another organisation, or one that is not the organisation of the address,
// is not found, and a candidate is sent to their own home (FR-E2). A suspended organisation's applicants are not shown at
// all (FR-D5).
export default async function ApplicantPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/applicants/[applicationId]">) {
  const [{ lang: path, slug, applicationId }, { notesBefore }] = await Promise.all([params, searchParams]);
  const lang = asLocale(path);
  const t = applicantsMessages(lang);
  const label = (status: Parameters<typeof applicationStatusLabel>[0]) => applicationStatusLabel(status, lang);
  const user = await requireUser(lang);
  if (user.accountKind === "worker") redirect(homePath(lang, user.accountKind));
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization />;
  const id = z.uuid().safeParse(applicationId);
  if (!id.success) notFound();
  const before = notesCursorSchema.safeParse(notesBefore);
  const first = await getApplicant(id.data);
  if (!first || first.organizationId !== organization.id) notFound();
  const firstOpen = first.status === "applied";
  if (firstOpen) await markApplicationViewed(id.data);
  const [reread, events, profile, documents, changed, notesPage, countries, languages, messaging] = await Promise.all([
    firstOpen ? getApplicant(id.data) : first,
    listApplicantEvents(id.data),
    getApplicantProfile(id.data),
    listSharedDocuments(id.data),
    isProfileChanged(id.data),
    listApplicationNotes(id.data, before.success ? before.data : undefined),
    getCountries(lang),
    getLanguages(lang),
    isReleased("release_messaging"),
  ]);
  if (!profile) notFound();
  const applicant = reread ?? first;
  const ended = applicant.stageChangeBlocked !== null && (await isSubscriptionEnded(organization.id));
  const targets = allowedTargets(applicant.status, "employer", { shortlisting: applicant.shortlistingAvailable });
  const name = applicant.applicantName ?? formerCandidate(lang);
  const upgradeForShortlisting =
    !applicant.stageChangeBlocked &&
    !applicant.shortlistingAvailable &&
    allowedTargets(applicant.status, "employer", { shortlisting: true }).includes("shortlisted");

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <PageHeader
        title={name}
        actions={
          messaging && applicant.applicantName && applicant.status !== "withdrawn" ? (
            <MessageButton contextType="application" contextId={applicant.id} slug={slug} recipient={name} />
          ) : undefined
        }
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.vacancies, href: jobsPath(lang, slug) },
              { label: applicant.jobTitle, href: jobPath(lang, slug, applicant.jobId) },
              { label: t.title, href: applicantsPath(lang, slug, { job: applicant.jobId }) },
              { label: name },
            ]}
          />
        }
      >
        <p className="text-body font-medium wrap-anywhere">{applicant.jobTitle}</p>
      </PageHeader>

      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.stage}</dt>
          <dd className="font-medium">{label(applicant.status)}</dd>
        </div>
        <div className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{t.applied}</dt>
          <dd className="font-medium">
            <time dateTime={applicant.appliedAt}>{formatShortDate(applicant.appliedAt, lang)}</time>
          </dd>
        </div>
      </dl>

      {applicant.stageChangeBlocked ? (
        <>
          <ReadOnlyPlanNotice
            lang={lang}
            ended={ended}
            billingHref={organization.role === "member" ? null : billingPath(lang, slug)}
            otherwise={t.stageBlocked}
          />
          {targets.length > 0 ? (
            <div>
              <ReadOnlyButton className="w-full sm:w-auto">{applicantsBoardMessages(lang).changeStage}</ReadOnlyButton>
            </div>
          ) : null}
        </>
      ) : targets.length > 0 ? (
        <div>
          <StageChange
            slug={slug}
            subject={{ kind: "application", id: applicant.id }}
            applicantName={name}
            targets={targets}
            noteMaxChars={applicant.noteMaxChars}
          />
        </div>
      ) : (
        <Notice tone="info" role="status">
          {t.finalStage(label(applicant.status))}
        </Notice>
      )}

      {upgradeForShortlisting ? <ShortlistingUpgrade lang={lang} role={organization.role} billingHref={billingPath(lang, slug)} /> : null}

      <ProfileSnapshot
        lang={lang}
        snapshot={profile.snapshot}
        coverNote={profile.coverNote}
        submittedAt={applicant.appliedAt}
        changed={changed}
        countries={Object.fromEntries(countries.map(({ code, name }) => [code, name]))}
        languages={Object.fromEntries(languages.map(({ code, name }) => [code, name]))}
      />

      <SharedDocuments
        lang={lang}
        slug={slug}
        subject={{ kind: "application", id: applicant.id }}
        documents={documents}
        shareEnded={changed === null}
        today={todayUtc()}
      />

      <InternalNotes
        lang={lang}
        slug={slug}
        subject={{ kind: "application", id: applicant.id }}
        notes={notesPage.notes}
        blocked={applicant.stageChangeBlocked !== null}
        olderHref={notesPage.hasMore ? `${applicantPath(lang, slug, applicant.id)}?notesBefore=${notesPage.notes.at(-1)?.id}` : null}
        newestHref={before.success ? applicantPath(lang, slug, applicant.id) : null}
      />

      <section aria-labelledby="history-heading" className="grid gap-2">
        <h2 id="history-heading" className="text-h2">
          {t.history}
        </h2>
        <ol className="grid gap-2">
          {events.map((event) => (
            <Card as="li" padding="sm" key={event.id} className="gap-1">
              <p className="font-medium">
                {event.fromStatus ? t.stageToStage(label(event.fromStatus), label(event.toStatus)) : label(event.toStatus)}
              </p>
              <p className="text-small text-muted-foreground wrap-anywhere">
                <time dateTime={event.createdAt}>{formatDateTime(event.createdAt, lang)}</time>
                {" · "}
                {event.actor === "employer" ? (event.actorName ?? t.teamMember) : t.actors[event.actor]}
              </p>
              {event.note ? (
                <div className="grid gap-0.5">
                  <p className="text-small text-muted-foreground">{t.visibleToCandidate}</p>
                  <p className="wrap-anywhere whitespace-pre-line">{event.note}</p>
                </div>
              ) : null}
            </Card>
          ))}
        </ol>
      </section>

      <TextLink standalone href={applicantReportPath(lang, slug, applicant.id)}>
        {t.reportProfile}
      </TextLink>
    </div>
  );
}
