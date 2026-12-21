import { LinkButton } from "@/components/layout/link-button";
import type { Locale } from "@/lib/i18n/locale";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { requirementResponsesComparePath, requirementResponsesPath } from "@/lib/routes";

type RequirementResponsesProps = {
  lang: Locale;
  slug: string;
  requirementId: string;
  count: number | null;
  updated: number;
  selected: string[];
  comparable: boolean;
};

// The way from a published requirement to the partners' responses (FR-O2), with how many there are and how many changed
// since they were opened, and the partners selected for it (FR-O3 step Record); a failed read leaves the count out, not
// the links. Compare responses is offered while a response is not withdrawn.
export function RequirementResponses({ lang, slug, requirementId, count, updated, selected, comparable }: RequirementResponsesProps) {
  const t = responseViewMessages(lang);
  return (
    <section aria-labelledby="requirement-responses-heading" className="grid gap-3">
      <h2 id="requirement-responses-heading" className="text-h2">
        {t.responses}
      </h2>
      <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
        {t.intro}
        {count !== null ? ` ${t.soFar(count)}` : null}
        {updated > 0 ? ` ${t.changedSince(updated)}` : null}
      </p>
      {selected.length > 0 ? (
        <p className="max-w-[65ch] text-body leading-relaxed">{t.selectedPartners(selected.length, selected.join(responseLabels(lang).listSeparator))}</p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <LinkButton href={requirementResponsesPath(lang, slug, requirementId)} variant="secondary" size="default">
          {t.seeResponses}
        </LinkButton>
        {comparable ? (
          <LinkButton href={requirementResponsesComparePath(lang, slug, requirementId)} variant="secondary" size="default">
            {t.compare}
          </LinkButton>
        ) : null}
      </div>
    </section>
  );
}
