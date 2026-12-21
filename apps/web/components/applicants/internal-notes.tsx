import { NoteForm } from "@/components/applicants/note-form";
import type { ReviewSubject } from "@/components/applicants/review-subject";
import { ReadOnlyButton } from "@/components/applicants/read-only-button";
import { READ_ONLY_REASON_ID } from "@/components/billing/read-only-plan";
import { Notice } from "@/components/forms/notice";
import { controlClassName } from "@/components/forms/control-class";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ApplicantNote } from "@/lib/dal/applicant-review";
import { formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { applicantsStageMessages } from "@/lib/i18n/messages/company/applicants-stage";
import { cn } from "@/lib/utils";

type InternalNotesProps = {
  lang: Locale;
  slug: string;
  subject: ReviewSubject;
  notes: ApplicantNote[];
  blocked: boolean;
  olderHref: string | null;
  newestHref: string | null;
};

// Notes belong to the organization: the candidate, and for a submitted candidate the partner, have no way to read them
// (FR-O5 AC5). Text is shown as typed, never as markup.
export function InternalNotes({ lang, slug, subject, notes, blocked, olderHref, newestHref }: InternalNotesProps) {
  const t = applicantsMessages(lang);
  const form = applicantsStageMessages(lang).note;
  const visibility = subject.kind === "submission" ? t.notes.visibleSubmission : t.notes.visibleApplication;
  return (
    <section aria-labelledby="notes-heading" className="grid gap-3">
      <div className="grid gap-1">
        <h2 id="notes-heading" className="text-h2">
          {t.notes.heading}
        </h2>
        <p className="text-small text-muted-foreground">{visibility}</p>
      </div>
      {blocked ? (
        <div className="grid gap-3">
          <Notice tone="info" role="status">
            {t.notes.blocked}
          </Notice>
          <div className="grid gap-1.5">
            <Label htmlFor="internal-note-read-only">{form.label}</Label>
            <Textarea id="internal-note-read-only" className={cn(controlClassName, "bg-muted")} readOnly aria-disabled="true" aria-describedby={READ_ONLY_REASON_ID} rows={3} />
          </div>
          <div>
            <ReadOnlyButton className="w-full sm:w-auto">{form.add}</ReadOnlyButton>
          </div>
        </div>
      ) : (
        <NoteForm slug={slug} subject={subject} visibility={visibility} />
      )}
      {notes.length === 0 ? (
        <p className="text-small text-muted-foreground">{t.notes.none}</p>
      ) : (
        <ul className="grid gap-2">
          {notes.map((note) => (
            <Card as="li" padding="sm" key={note.id} className="gap-1">
              <p className="text-small font-medium text-muted-foreground">{t.notes.note}</p>
              <p className="wrap-anywhere whitespace-pre-line">{note.body}</p>
              <p className="text-small text-muted-foreground wrap-anywhere">
                {note.authorName ?? t.teamMember}
                {" · "}
                <time dateTime={note.createdAt}>{formatDateTime(note.createdAt, lang)}</time>
              </p>
            </Card>
          ))}
        </ul>
      )}
      {olderHref || newestHref ? (
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-small">
          {olderHref ? (
            <TextLink standalone href={olderHref}>
              {t.notes.older}
            </TextLink>
          ) : null}
          {newestHref ? (
            <TextLink standalone href={newestHref}>
              {t.notes.newest}
            </TextLink>
          ) : null}
        </p>
      ) : null}
    </section>
  );
}
