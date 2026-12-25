import type { JobOrderReason } from "@/lib/dal/job-orders";
import { type Locale } from "@/lib/i18n/locale";
import { jobOrderLabels } from "@/lib/i18n/messages/network/job-order-labels";
import { billingPath, workforceProfilePath } from "@/lib/routes";


export function employerLabel(name: string | null, lang: Locale): string {
  return name ?? jobOrderLabels(lang).companyNotNamed;
}

// FR-N1 AC8: "Fewer than 5" below the threshold the database applies, otherwise the count.
export function responsesText(count: number | null, fewerThan: number | null, lang: Locale): string | null {
  const t = jobOrderLabels(lang);
  if (fewerThan !== null) return t.fewerThanResponses(fewerThan);
  if (count !== null) return t.responses(count);
  return null;
}

// What a partner that sees only the title is told (FR-N1 AC3, AC11), and the section of its own pages that fixes it: the
// countries it serves, the occupations it lists, or the plan (which owners and admins manage; a member is told only).
export function reasonOf(
  reason: JobOrderReason,
  { lang, slug, country, canManage }: { lang: string; slug: string; country: string; canManage: boolean },
): { text: string; action: { href: string; label: string } | null } {
  const t = jobOrderLabels(lang).reasons;
  const profile = workforceProfilePath(lang, slug);
  switch (reason) {
    case "served_country_missing":
      return {
        text: t.servedCountryMissing(country),
        action: { href: `${profile}#where-you-serve-heading`, label: t.editCountries },
      };
    case "occupation_missing":
      return {
        text: t.occupationMissing,
        action: { href: `${profile}#what-you-offer-heading`, label: t.editOccupations },
      };
    case "plan_required":
      return {
        text: t.planRequired,
        action: canManage ? { href: billingPath(lang, slug), label: t.choosePlan } : null,
      };
  }
}

export function jobOrderCountText(count: number, hasMore: boolean, lang: Locale): string {
  const t = jobOrderLabels(lang);
  return hasMore ? t.shownMore(count) : t.shown(count);
}
