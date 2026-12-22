import type { ReleaseSwitch } from "@/lib/dal/release";
import { type Locale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import type { PlatformRole } from "@/lib/validation/admin";

type NavKey = keyof ReturnType<typeof adminMessages>["nav"];

// An entry of a Phase 2 release is shown only while its release switch is on, as its pages answer not found otherwise.
type Entry = { key: NavKey; segment: string; roles: readonly PlatformRole[]; release?: ReleaseSwitch };

const both = ["admin", "trust_safety"] as const;

// The functions of the console and the roles that have them, after the dashboard (the console's home, with the
// figures of the two administrator roles).
// The page guards use the same table, so a role never sees a link to a page that answers it with not found. The plan editor and the settings (FR-R2) and the retention periods
// (FR-S3) belong to the administrator and are not behind a release switch: switching a release on is done there, and the
// periods govern Phase 1 data too. So do the direct-hiring rules (FR-Q5), which are set after legal review before the
// releases that apply them go live.
export const adminEntries = [
  { key: "dashboard", segment: "", roles: both },
  { key: "users", segment: "users", roles: both },
  { key: "organizations", segment: "organizations", roles: both },
  { key: "statistics", segment: "statistics", roles: ["admin"] },
  { key: "plans", segment: "plans", roles: ["admin"] },
  { key: "settings", segment: "settings", roles: ["admin"] },
  { key: "retention", segment: "retention", roles: ["admin"] },
  { key: "directHiringRules", segment: "direct-hiring-rules", roles: ["admin"] },
  { key: "industries", segment: "industries", roles: ["admin"] },
  { key: "occupations", segment: "occupations", roles: ["admin"] },
  { key: "legal", segment: "legal", roles: ["admin"] },
  { key: "audit", segment: "audit", roles: ["admin"] },
  { key: "staff", segment: "staff", roles: ["admin"] },
  { key: "mfaReset", segment: "mfa-reset", roles: ["admin"] },
  { key: "reports", segment: "reports", roles: both },
  { key: "moderation", segment: "moderation", roles: ["trust_safety"] },
  { key: "suspensions", segment: "suspensions", roles: ["trust_safety"] },
  {
    key: "partners",
    segment: "partners",
    roles: ["trust_safety", "verification_reviewer", "admin"],
    release: "release_partner_directories",
  },
  { key: "appeals", segment: "appeals", roles: both, release: "release_partner_directories" },
] as const satisfies readonly Entry[];

// The entries a person's roles give, each with its label in the page's language.
export function entriesFor(roles: readonly PlatformRole[], released: readonly ReleaseSwitch[], lang: Locale) {
  const labels = adminMessages(lang).nav;
  return adminEntries
    .filter((entry: Entry) => entry.roles.some((role) => roles.includes(role)) && (!entry.release || released.includes(entry.release)))
    .map((entry) => ({ ...entry, label: labels[entry.key] }));
}
