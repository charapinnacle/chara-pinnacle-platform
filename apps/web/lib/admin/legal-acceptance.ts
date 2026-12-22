import type { LegalAcceptance } from "@/lib/dal/admin";
import { legalAdminMessages } from "@/lib/i18n/messages/admin/legal";
import { partnerLegalSlugs } from "@/lib/public/navigation";

type Audiences = ReturnType<typeof legalAdminMessages>["audiences"];

// The audiences of public.admin_legal_acceptance: a sign-up list (account kind, or partner type for a partner company
// user), or 'org:<type>' for the organisations of a partner type whose owner's consent counts. An audience without a
// name shows its code.
export function acceptanceLine({ audience, accepted, total }: LegalAcceptance, lang: string): string {
  const t = legalAdminMessages(lang);
  const label = Object.hasOwn(t.audiences, audience) ? t.audiences[audience as keyof Audiences] : audience;
  return t.acceptance(label, accepted, total);
}

export const legalDocumentGroups = ["all", "partner"] as const;

export type LegalDocumentGroup = (typeof legalDocumentGroups)[number];

export function legalDocumentGroup(value: unknown): LegalDocumentGroup {
  return value === "partner" ? "partner" : "all";
}

export function inLegalDocumentGroup(slug: string, group: LegalDocumentGroup): boolean {
  return group === "all" || partnerLegalSlugs.includes(slug);
}
