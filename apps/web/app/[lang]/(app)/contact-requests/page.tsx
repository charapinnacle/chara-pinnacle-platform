import { Handshake } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnswerContactRequest } from "@/components/contact-requests/answer-contact-request";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { contactRequestTones } from "@/lib/contact-requests/presentation";
import { listReceivedContactRequests, type ReceivedContactRequest } from "@/lib/dal/contact-requests";
import { getCountries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getMyCard } from "@/lib/dal/worker-visibility";
import { requireCandidate } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { contactRequestsMessages } from "@/lib/i18n/messages/network/contact-requests";
import { contactRequestPresentationMessages } from "@/lib/i18n/messages/network/contact-requests-presentation";
import { rich } from "@/lib/i18n/rich";
import { conversationPath, findWorkersCardPath, reportPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact-requests">): Promise<Metadata> {
  return { title: contactRequestsMessages((await params).lang).title, robots: { index: false } };
}

function RequestDetails({ request, lang, countries }: { request: ReceivedContactRequest; lang: Locale; countries: Record<string, string> }) {
  const t = contactRequestsMessages(lang);
  const country = request.organizationCountry ? (countries[request.organizationCountry] ?? request.organizationCountry) : null;
  return (
    <>
      <p className="text-body text-muted-foreground">
        {formsMessages(lang).organizationTypes[request.organizationType]}
        {country ? ` · ${country}` : ""} ·{" "}
        {rich(t.received(formatDate(request.createdAt, lang)), { time: (chunk) => <time dateTime={request.createdAt}>{chunk}</time> })}
      </p>
      <p className="text-body leading-relaxed whitespace-pre-line wrap-anywhere">{request.message}</p>
      {request.jobId && request.jobTitle ? (
        <p className="text-body">
          {rich(t.invitesToApply(request.jobTitle), { link: (chunk) => <TextLink href={`/${lang}/jobs/${request.jobId}`}>{chunk}</TextLink> })}
        </p>
      ) : null}
      <p className="text-small">
        <TextLink href={reportPath(lang, "contact_request", request.id)}>
          {t.report}
          <span className="sr-only">{t.reportFrom(request.organizationName)}</span>
        </TextLink>
      </p>
    </>
  );
}

// The contact requests companies sent the worker from Find Workers (FR-Q3 AC10, AC11; SOP steps Notify, Decide, Reveal;
// NFR-U4), while Find Workers is released: the requests waiting for an answer first, with the date they close, then the
// answered ones with their status and next step. Accepting shares the first and last name with that company only, unless
// the worker shows the full profile, which companies see with the name already. Each request can be reported (FR-Q3 AC11,
// FR-S1); one hidden by moderation leaves the list.
export default async function ContactRequestsPage({ params }: PageProps<"/[lang]/contact-requests">) {
  const lang = asLocale((await params).lang);
  const t = contactRequestsMessages(lang);
  const { receivedStatus, receivedNextSteps } = contactRequestPresentationMessages(lang);
  if (!(await isReleased("release_find_workers"))) notFound();
  await requireCandidate(lang);
  const [requests, countryList, messaging, card] = await Promise.all([
    listReceivedContactRequests(),
    getCountries(lang),
    isReleased("release_messaging"),
    getMyCard(),
  ]);
  const fullProfile = card?.fullProfile ?? false;
  const countries = Object.fromEntries(countryList.map(({ code, name }) => [code, name]));
  const waiting = requests.filter(({ status }) => status === "pending");
  const answered = requests.filter(({ status }) => status !== "pending");

  return (
    <div className="grid w-full gap-section">
      <PageHeader title={t.title} description={fullProfile ? t.descriptionFull : t.descriptionCard} />
      {requests.length === 0 ? (
        <div role="status">
          <EmptyState icon={Handshake} title={t.emptyTitle} description={t.emptyDescription}>
            <TextLink standalone href={findWorkersCardPath(lang)}>
              {t.seeCard}
            </TextLink>
          </EmptyState>
        </div>
      ) : (
        <>
          <section aria-labelledby="waiting-heading" className="grid gap-3">
            <h2 id="waiting-heading" className="text-h2">
              {t.waitingHeading}
            </h2>
            {waiting.length === 0 ? (
              <p className="text-body text-muted-foreground">{t.noneWaiting}</p>
            ) : (
              <ul className="grid gap-3">
                {waiting.map((request) => (
                  <Card as="li" key={request.id} padding="lg" className="gap-2">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 className="text-h3 min-w-0 wrap-anywhere">{request.organizationName}</h3>
                      <StatusBadge status={contactRequestTones.pending}>{receivedStatus.pending}</StatusBadge>
                    </div>
                    <RequestDetails request={request} lang={lang} countries={countries} />
                    <p className="text-small text-muted-foreground">
                      {fullProfile ? t.acceptingFull(request.organizationName) : t.acceptingCard(request.organizationName)}{" "}
                      {rich(t.answerBy(formatDate(request.expiresAt, lang)), {
                        time: (chunk) => <time dateTime={request.expiresAt}>{chunk}</time>,
                      })}
                    </p>
                    <AnswerContactRequest requestId={request.id} organizationName={request.organizationName} />
                  </Card>
                ))}
              </ul>
            )}
          </section>
          {answered.length > 0 ? (
            <section aria-labelledby="answered-heading" className="grid gap-3">
              <h2 id="answered-heading" className="text-h2">
                {t.earlierHeading}
              </h2>
              <ul className="grid gap-3">
                {answered.map((request) => (
                  <Card as="li" key={request.id} padding="lg" className="gap-2">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 className="text-h3 min-w-0 wrap-anywhere">{request.organizationName}</h3>
                      <StatusBadge status={contactRequestTones[request.status]}>{receivedStatus[request.status]}</StatusBadge>
                    </div>
                    <RequestDetails request={request} lang={lang} countries={countries} />
                    <p className="text-small text-muted-foreground">{receivedNextSteps[request.status]}</p>
                    {request.conversationId ? (
                      <p>
                        <TextLink href={conversationPath(lang, null, request.conversationId)}>
                          {t.openConversationWithCompany(request.organizationName)}
                        </TextLink>
                      </p>
                    ) : request.status === "accepted" && messaging ? (
                      <div>
                        <MessageButton contextType="contact_request" contextId={request.id} slug={null} recipient={request.organizationName} />
                      </div>
                    ) : null}
                  </Card>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
