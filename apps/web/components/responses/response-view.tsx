import { Notice } from "@/components/forms/notice";
import type { ResponseDetail, ResponseTerms } from "@/lib/dal/responses";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { feeText, termsLines } from "@/lib/responses/presentation";

// The proposal of a response as get_response returns it, and nothing more (NFR-S11, FR-O2 AC1 read view, AC10): the
// workers offered, from when, the timeline, the experience, the fee and the notes, with the statement that the platform
// is not a party next to the fee.
type ResponseViewProps = {
  lang: Locale;
  response: ResponseDetail;
  view: "partner" | "employer";
  // The skills and fee terms beside the response, and the names of the languages they may name.
  terms?: ResponseTerms;
  languageNames?: ReadonlyMap<string, string>;
};

export function ResponseView({ lang, response, view, terms, languageNames }: ResponseViewProps) {
  const t = responseViewMessages(lang);
  const labels = responseLabels(lang);
  const details: (readonly [string, React.ReactNode])[] = [
    [t.workersOffered, t.offeredOfNeeded(response.capacity, response.workersNeeded)],
    [t.availableFrom, <time key="from" dateTime={response.availableFrom}>{formatDate(response.availableFrom, lang)}</time>],
    [t.feeModel, labels.feeModels[response.feeModel]],
    [labels.fee, feeText(response.feeModel, response.feeAmount, response.feeCurrency, lang)],
    ...termsLines(terms, (code) => languageNames?.get(code) ?? code, false, lang),
  ];
  const texts: (readonly [string, string | null])[] = [
    [t.timeline, response.timelineNote],
    [t.experience, response.experienceNote],
    [t.notes, response.notes],
  ];
  return (
    <section aria-labelledby="response-proposal-heading" className="grid gap-4">
      <h2 id="response-proposal-heading" className="text-h2">
        {t.proposal}
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
        {details.map(([term, value]) => (
          <div key={term} className="grid content-start gap-0.5 bg-card p-card">
            <dt className="text-small text-muted-foreground">{term}</dt>
            <dd className="font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <Notice tone="info" role="note">
        {view === "partner" ? labels.notAParty : labels.notAPartyEmployer}
      </Notice>
      {texts.map(([term, value]) =>
        value ? (
          <div key={term} className="grid gap-1">
            <h3 className="text-h3">{term}</h3>
            <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{value}</p>
          </div>
        ) : null,
      )}
    </section>
  );
}
