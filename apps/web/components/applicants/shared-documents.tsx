import { OpenDocumentButton } from "@/components/applicants/open-document-button";
import type { ReviewSubject } from "@/components/applicants/review-subject";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { Card } from "@/components/layout/card";
import type { SharedDocument } from "@/lib/dal/applicant-review";
import { expiryLabel, formatFileSize } from "@/lib/documents/presentation";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { documentTypeOptionsIn } from "@/lib/validation/documents";

type SharedDocumentsProps = {
  lang: Locale;
  slug: string;
  subject: ReviewSubject;
  documents: SharedDocument[];
  shareEnded: boolean;
  today: string;
};

// The documents of the share, never a storage path or a link: a link is asked for when a member presses Open.
export function SharedDocuments({ lang, slug, subject, documents, shareEnded, today }: SharedDocumentsProps) {
  const t = applicantsMessages(lang).documents;
  const typeLabels: Record<string, string> = Object.fromEntries(documentTypeOptionsIn(lang).map((option) => [option.value, option.label]));
  const submission = subject.kind === "submission";
  return (
    <section aria-labelledby="documents-heading" className="grid gap-3">
      <h2 id="documents-heading" className="text-h2">
        {t.heading}
      </h2>
      {shareEnded ? (
        <Notice tone="info" role="status">
          {submission ? t.shareEndedSubmission : t.shareEndedApplication}
        </Notice>
      ) : documents.length === 0 ? (
        <EmptyState
          title={t.none}
          description={submission ? t.noneSubmission : t.noneApplication}
        />
      ) : (
        <ul className="grid gap-2">
          {documents.map((document) => {
            const expiry = expiryLabel(document.expiresOn, today, lang);
            return (
              <Card as="li" padding="sm" key={document.id} className="gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="grid min-w-0 gap-0.5">
                  <p className="font-medium wrap-anywhere">{document.title}</p>
                  <p className="text-small text-muted-foreground wrap-anywhere">
                    {typeLabels[document.type]} · {document.fileName} · {formatFileSize(document.sizeBytes, lang)}
                    {document.expiresOn ? ` · ${expiry ?? t.expires(formatDate(document.expiresOn, lang))}` : ""}
                  </p>
                </div>
                {document.available ? (
                  <OpenDocumentButton slug={slug} subject={subject} documentId={document.id} title={document.title} />
                ) : (
                  <p className="text-small text-muted-foreground">{t.checking}</p>
                )}
              </Card>
            );
          })}
        </ul>
      )}
    </section>
  );
}
