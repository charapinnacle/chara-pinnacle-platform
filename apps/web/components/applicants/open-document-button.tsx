"use client";

import { FormButton } from "@/components/forms/form-button";
import { useActionCall } from "@/components/feedback/use-action-call";
import type { ReviewSubject } from "@/components/applicants/review-subject";
import { openApplicantDocument } from "@/lib/actions/applicant-review";
import { openSubmissionDocument } from "@/lib/actions/submission-pipeline";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { useLang } from "@/lib/i18n/use-lang";

type OpenDocumentButtonProps = { slug: string; subject: ReviewSubject; documentId: string; title: string };

// Each press asks for a new link that lives 60 seconds and makes the browser save the file; the press is logged for
// the candidate by the database.
export function OpenDocumentButton({ slug, subject, documentId, title }: OpenDocumentButtonProps) {
  const t = applicantsBoardMessages(useLang());
  const open = useActionCall(t.documentNotOpened);
  return (
    <FormButton
      type="button"
      variant="secondary"
      busy={open.pending}
      onClick={() =>
        open.run(async () => {
          const result =
            subject.kind === "submission"
              ? await openSubmissionDocument(slug, subject.id, documentId)
              : await openApplicantDocument(slug, subject.id, documentId);
          if (result.url) window.location.assign(result.url);
          return result;
        }, t.downloadStarting)
      }
    >
      {t.open}
      <span className="sr-only normal-case"> {title}</span>
    </FormButton>
  );
}
