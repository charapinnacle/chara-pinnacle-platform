import { Send } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { ResponseStatusBadge } from "@/components/responses/response-status";
import { listMyResponses } from "@/lib/dal/responses";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import { employerLabel } from "@/lib/job-orders/presentation";
import { feeText, myResponsesCountText } from "@/lib/responses/presentation";
import { jobOrdersPath, responsePath, responsesPath } from "@/lib/routes";

const withTime = (text: string, dateTime: string) => rich(text, { time: (chunk) => <time dateTime={dateTime}>{chunk}</time> });

type MyResponseListProps = {
  lang: Locale;
  slug: string;
  organizationId: string;
  cursor: string | null;
  countries: Map<string, string>;
};

// One page of the responses the partner sent, newest first (FR-O2 pages, NFR-U4): the requirement as the partner knows
// it (its own title and the employer only when named, "Company not named" otherwise, NFR-S11), the status, the workers
// offered and the fee.
export async function MyResponseList({ lang, slug, organizationId, cursor, countries }: MyResponseListProps) {
  const t = responseViewMessages(lang);
  const { responses, nextCursor, cursorIgnored } = await listMyResponses(organizationId, cursor);
  if (responses.length === 0) {
    return (
      <div role="status">
        <EmptyState icon={Send} title={t.noResponses} description={t.noResponsesPartner}>
          <TextLink standalone href={jobOrdersPath(lang, slug)}>
            {t.seeJobOrders}
          </TextLink>
        </EmptyState>
      </div>
    );
  }
  return (
    <div className="grid gap-4">
      {cursorIgnored ? (
        <Notice tone="info" role="status">
          {t.pageGone}
        </Notice>
      ) : null}
      <p role="status" aria-live="polite" className="text-body text-muted-foreground">
        {myResponsesCountText(responses.length, nextCursor !== null, lang)}
      </p>
      <ul className="divide-y border-y" aria-label={t.responses}>
        {responses.map((response) => (
          <li key={response.id} className="grid gap-2 py-5">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h2 className="text-h3 min-w-0">
                <TextLink href={responsePath(lang, slug, response.id)} className="break-words">
                  {response.title}
                </TextLink>
              </h2>
              <ResponseStatusBadge lang={lang} status={response.status} view="partner" />
            </div>
            <p className="text-body break-words">{employerLabel(response.employerName, lang)}</p>
            <p className="text-small text-muted-foreground">
              {countries.get(response.countryCode) ?? response.countryCode} · {t.offeredOf(response.capacity, response.workersNeeded)} ·{" "}
              {feeText(response.feeModel, response.feeAmount, response.feeCurrency, lang)}
            </p>
            <p className="text-small text-muted-foreground">
              {withTime(t.sentOn(formatDate(response.createdAt, lang)), response.createdAt)}
              {response.version > 1 ? <> · {withTime(t.changedOn(formatDate(response.updatedAt, lang)), response.updatedAt)}</> : null}
              {response.withdrawnAt ? <> · {withTime(t.withdrawnOn(formatDate(response.withdrawnAt, lang)), response.withdrawnAt)}</> : null}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {nextCursor ? (
          <TextLink standalone href={responsesPath(lang, slug, nextCursor)}>
            {t.showMore}
          </TextLink>
        ) : null}
        {cursor ? (
          <TextLink standalone href={responsesPath(lang, slug)}>
            {t.firstPage}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}
