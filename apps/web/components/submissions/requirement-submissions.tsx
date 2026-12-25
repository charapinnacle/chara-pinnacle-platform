import { LinkButton } from "@/components/layout/link-button";
import { formatCount } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { submissionEmployerMessages } from "@/lib/i18n/messages/network/submission-employer";
import { submissionPipelinePath } from "@/lib/routes";

type RequirementSubmissionsProps = {
  lang: Locale;
  slug: string;
  requirementId: string;
  // The partners of the submitted candidates who have not withdrawn, one entry per candidate; null when the read failed.
  partners: string[] | null;
};

// The way from a requirement to its submitted candidates in the pipeline (FR-O5 AC1): how many there are and the
// partners that submitted them, labelled as in the pipeline; a failed read leaves the count out, not the link.
export function RequirementSubmissions({ lang, slug, requirementId, partners }: RequirementSubmissionsProps) {
  const t = submissionEmployerMessages(lang);
  const counts = new Map<string, number>();
  for (const partner of partners ?? []) counts.set(partner, (counts.get(partner) ?? 0) + 1);
  return (
    <section aria-labelledby="requirement-submissions-heading" className="grid gap-3">
      <h2 id="requirement-submissions-heading" className="text-h2">
        {t.heading}
      </h2>
      {partners !== null ? (
        <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
          {partners.length === 0 ? t.noneYet : t.submittedCount(partners.length)}
        </p>
      ) : null}
      {counts.size > 0 ? (
        <ul className="grid gap-1 text-body">
          {[...counts].map(([partner, count]) => (
            <li key={partner} className="wrap-anywhere">
              {t.byPartner(partner, formatCount(count, lang))}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <LinkButton href={submissionPipelinePath(lang, slug, { requirement: requirementId })} variant="secondary" size="default">
          {t.seeSubmitted}
        </LinkButton>
      </div>
    </section>
  );
}
