import type { Database } from "@chara-pinnacle/db-types";
import type { FollowedCompany, SavedPartner } from "@/lib/dal/connections";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { connectionDetailsMessages } from "@/lib/i18n/messages/network/connections-details";
import { companyPagePath, partnerProfilePath } from "@/lib/routes";

type OrganizationType = Database["public"]["Enums"]["organization_type"];

export type ConnectionItem = { id: string; name: string; href: string; details: string[]; at: string };

export const SAVED_PARTNERS_HEADING_ID = "saved-partners-heading";
export const FOLLOWING_HEADING_ID = "following-heading";

function typeBasedIn(lang: string, type: OrganizationType, basedIn: string): string {
  return connectionDetailsMessages(lang).typeBasedIn(formsMessages(lang).organizationTypes[type], basedIn);
}

// A saved partner as its row shows it (FR-L4 AC10): display name, based in and the countries it serves.
export function savedPartnerItem(lang: string, partner: SavedPartner): ConnectionItem {
  const t = connectionDetailsMessages(lang);
  return {
    id: partner.id,
    name: partner.displayName,
    href: partnerProfilePath(lang, partner.slug),
    details: [
      typeBasedIn(lang, partner.organizationType, partner.basedIn),
      ...(partner.servedCountries.length > 0 ? [t.serves(partner.servedCountries.join(t.listSeparator))] : []),
    ],
    at: partner.savedAt,
  };
}

// A followed company links to its company page (an employer) or its partner profile. Its second line says what a follow
// brings: the follower digest lists the new vacancies of an employer; a recruitment or staffing company publishes nothing
// that is followed yet, so its row promises no news.
export function followedCompanyItem(lang: string, company: FollowedCompany): ConnectionItem {
  const { followNews } = connectionDetailsMessages(lang);
  return {
    id: company.id,
    name: company.displayName,
    href:
      company.organizationType === "employer" ? companyPagePath(lang, company.slug) : partnerProfilePath(lang, company.slug),
    details: [
      typeBasedIn(lang, company.organizationType, company.basedIn),
      company.organizationType === "employer" ? followNews.employer : followNews.partner,
    ],
    at: company.followedAt,
  };
}
