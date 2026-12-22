import { LinkButton } from "@/components/layout/link-button";
import type { Requirement } from "@/lib/dal/requirements";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { charaMatchPath } from "@/lib/routes";
import { charaMatchQuery } from "@/lib/validation/chara-match";

// The way from a requirement to CHARA Match (ARCHITECTURE.md section 9.3): the form opens with the destination, industry,
// first occupation and its quantity, start and recruitment type of the requirement. A start date already past is left
// for the employer to choose.
export function RequirementCharaMatch({ lang, slug, requirement, today }: { lang: Locale; slug: string; requirement: Requirement; today: string }) {
  const t = requirementDetailTexts(lang).match;
  const [occupation] = requirement.occupations;
  const query = charaMatchQuery({
    destination: requirement.countryCode,
    industry: requirement.industryCode,
    occupation: occupation?.code,
    workers: String(occupation?.quantity ?? requirement.workersNeeded),
    start: requirement.startDate >= today ? requirement.startDate : undefined,
    recruitment: requirement.recruitmentPreference,
  });
  return (
    <section aria-labelledby="requirement-match-heading" className="grid gap-3">
      <h2 id="requirement-match-heading" className="text-h2">
        CHARA Match
      </h2>
      <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
        {t.body}
      </p>
      <div className="flex flex-wrap gap-3">
        <LinkButton href={charaMatchPath(lang, slug, query)} variant="secondary" size="default">
          {t.button}
        </LinkButton>
      </div>
    </section>
  );
}
