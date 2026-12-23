import { LegalLink } from "@/components/forms/text-link";
import { formatDate } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { workforceCommitmentMessages } from "@/lib/i18n/messages/network/workforce-commitment";
import { parseLegalBody } from "@/lib/public/legal-body";
import { COMMITMENT_SLUG } from "@/lib/validation/commitment";
import { displayTitle } from "@/lib/validation/consents";

type CommitmentDocumentProps = {
  document: { title: string; version: number; body: string; changeSummary: string; publishedAt: string };
  // An earlier version was accepted: what changed is shown above the text.
  outdated: boolean;
  lang: Locale;
};

// The text of the employer-pays commitment as the owner accepts it (FR-J3): its version and date, what changed when an
// earlier version was accepted, and a link to its legal page. The legal text itself stays in English.
export function CommitmentDocument({ document, outdated, lang }: CommitmentDocumentProps) {
  const t = workforceCommitmentMessages(lang);
  const title = displayTitle(document.title);
  return (
    <section aria-labelledby="commitment-title" className="grid gap-4 rounded-xl border bg-card p-card">
      <div className="grid gap-1.5">
        <h2 id="commitment-title" className="text-h3">
          {title}
        </h2>
        <p className="text-small text-muted-foreground">
          {t.version(document.version, formatDate(document.publishedAt, lang))}
        </p>
        {outdated ? (
          <p className="text-small leading-relaxed">
            <span className="font-medium">{t.whatChanged}</span> {document.changeSummary}
          </p>
        ) : null}
      </div>
      <div className="grid gap-3 text-small leading-relaxed">
        {parseLegalBody(document.body).map((block, index) =>
          block.kind === "heading" ? (
            <h3 key={index} className="text-body font-semibold">
              {block.text}
            </h3>
          ) : (
            <p key={index} className="whitespace-pre-line wrap-anywhere">
              {block.text}
            </p>
          ),
        )}
      </div>
      <LegalLink lang={lang} slug={COMMITMENT_SLUG} newTabLabel={t.fullTextOf(title)} standalone className="-mb-1.5">
        {formsMessages(lang).readFullText}
      </LegalLink>
    </section>
  );
}
