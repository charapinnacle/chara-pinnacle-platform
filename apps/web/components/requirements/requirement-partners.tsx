import { LinkButton } from "@/components/layout/link-button";
import type { Requirement } from "@/lib/dal/requirements";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { destinationsText } from "@/lib/requirements/suggestions";
import { requirementPartnersPath } from "@/lib/routes";

// The way from a requirement that needs partners to its suggested partners (FR-M3 step Trigger; FR-M1 AC9): a preview
// while it is a draft, the list once it is published.
export function RequirementPartners({ lang, slug, requirement }: { lang: Locale; slug: string; requirement: Requirement }) {
  const t = requirementDetailTexts(lang).partners;
  const countries = destinationsText([{ code: requirement.countryCode, name: requirement.country }, ...requirement.destinations], lang);
  return (
    <section aria-labelledby="requirement-partners-heading" className="grid gap-3">
      <h2 id="requirement-partners-heading" className="text-h2">
        {t.heading}
      </h2>
      <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
        {requirement.status === "draft" ? t.draft(countries) : t.published(countries)}
      </p>
      <div className="flex flex-wrap gap-3">
        <LinkButton href={requirementPartnersPath(lang, slug, requirement.id)} variant="secondary" size="default">
          {t.button}
        </LinkButton>
      </div>
    </section>
  );
}
