import type { Database } from "@chara-pinnacle/db-types";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import type { ReleaseSwitch } from "@/lib/release";

type LinkKey = keyof ReturnType<typeof navigationMessages>["links"];
type DocumentKey = keyof ReturnType<typeof navigationMessages>["documents"];
type Labelled = { path: string; label: string };

export const EMPLOYERS_PATH = "employers";
export const RECRUITMENT_DIRECTORY_PATH = "partners/recruitment";
export const STAFFING_DIRECTORY_PATH = "partners/staffing";
export const JOB_ORDERS_PATH = "job-orders";
export const FIND_COMPANIES_PATH = "companies";
export const FIND_WORKERS_PATH = "find-workers";
export const REQUEST_WORKERS_PATH = "request-workers";
export const CORRIDORS_PATH = "corridors";
export const NETWORK_PATH = "network";
export const FOR_PARTNERS_PATH = "for-partners";

// The header, at its right side before Sign in and Post a job: the workers' search, the employers' page and, while release
// 2a is on (FR-L5), the two partner directories. Below 1024 px they are in the Menu.
const headerLinkKeys = [
  { path: "jobs", key: "findJobs" },
  { path: EMPLOYERS_PATH, key: "employers" },
  { path: RECRUITMENT_DIRECTORY_PATH, key: "recruitmentCompanies" },
  { path: STAFFING_DIRECTORY_PATH, key: "staffingCompanies" },
] as const satisfies readonly { path: string; key: LinkKey }[];

function labelled(lang: string, links: readonly { path: string; key: LinkKey }[]): Labelled[] {
  const { links: labels } = navigationMessages(lang);
  return links.map(({ path, key }) => ({ path, label: labels[key] }));
}

export function headerLinks(lang: string): Labelled[] {
  return labelled(lang, headerLinkKeys);
}

const directoryPaths: readonly string[] = [RECRUITMENT_DIRECTORY_PATH, STAFFING_DIRECTORY_PATH];

// The directories exist only while release 2a is on.
export function releasedHeaderLinks(released: readonly ReleaseSwitch[], lang: string): Labelled[] {
  return headerLinks(lang).filter(({ path }) => !directoryPaths.includes(path) || released.includes("release_partner_directories"));
}

// The navigation of the client's structure (section 2) that Phase 1 does not have, in its order, with the release that
// makes an item a page and its address then (FR-L5). Until its release is on an item is named in the menu as plain text,
// never a link, so the client sees where it will go. The partner directories (release 2a), Job Orders (release 2b, V40),
// Find Companies (release 2b, V53), Find Workers (release 2c, V69) and Request Workers (release 2c, V71, a public page
// that leads employers to the staffing partners) exist, and so do the Workforce corridors (release_corridors); an item's
// path and release here also put it in the sitemap.
type NetworkFeature = { key: LinkKey; path: string; release: ReleaseSwitch };

export const networkFeatures: readonly NetworkFeature[] = [
  { key: "findWorkers", path: FIND_WORKERS_PATH, release: "release_find_workers" },
  { key: "requestWorkers", path: REQUEST_WORKERS_PATH, release: "release_messaging" },
  { key: "findCompanies", path: FIND_COMPANIES_PATH, release: "release_job_orders" },
  { key: "recruitmentPartners", path: RECRUITMENT_DIRECTORY_PATH, release: "release_partner_directories" },
  { key: "staffingPartners", path: STAFFING_DIRECTORY_PATH, release: "release_partner_directories" },
  { key: "workforceCorridors", path: CORRIDORS_PATH, release: "release_corridors" },
  { key: "jobOrders", path: JOB_ORDERS_PATH, release: "release_job_orders" },
];

export function laterPhaseFeatures(lang: string): string[] {
  return labelled(lang, networkFeatures).map(({ label }) => label);
}

// The items of the network for the release switches that are on: a released item is a link, the others stay labels.
export function networkMenu(released: readonly ReleaseSwitch[], lang: string): { links: Labelled[]; later: string[] } {
  const links: Labelled[] = [];
  const later: string[] = [];
  const { links: labels } = navigationMessages(lang);
  for (const { key, path, release } of networkFeatures) {
    if (released.includes(release)) links.push({ path, label: labels[key] });
    else later.push(labels[key]);
  }
  return { links, later };
}

// Every page of the network serves companies (employers and partners), none a person looking for work.
const companyPaths = new Set<string>([EMPLOYERS_PATH, FOR_PARTNERS_PATH, ...networkFeatures.map(({ path }) => path)]);

// A signed-in worker is not offered the employer's or a partner's side of the site, and a signed-in company not the job
// seeker's.
export function forAccountKind<T extends { path: string }>(
  links: readonly T[],
  accountKind: Database["public"]["Enums"]["account_kind"] | null | undefined,
): T[] {
  if (accountKind === "worker") return links.filter(({ path }) => !companyPaths.has(path));
  if (accountKind === "company") return links.filter(({ path }) => path !== "jobs");
  return [...links];
}

export function guestLinks(lang: string): [Labelled, Labelled] {
  const { signIn, signUp } = navigationMessages(lang);
  return [
    { path: "login", label: signIn },
    { path: "signup", label: signUp },
  ];
}

export const LEGAL_INDEX_PATH = "legal";

// The billing terms are not shown to a signed-in person who is not an employer: a candidate's pages hold no billing link (FR-G6 AC5).
export const BILLING_TERMS_PATH = "legal/subscription-and-billing-terms";

// Pricing was hidden from the public site from 13 Nov 2026 until the client showed it again.
export const SHOW_PRICING = true;

// The public footer: three quiet columns under the logo. Every legal document is two clicks away from every page (the last
// link leads to the index).
export function publicFooterColumns(lang: string): { id: string; title: string; links: Labelled[] }[] {
  const { columns, documents } = navigationMessages(lang);
  return [
    {
      id: "platform",
      title: columns.platform,
      links: labelled(lang, [
        { path: "jobs", key: "findJobs" },
        { path: EMPLOYERS_PATH, key: "forEmployers" },
        { path: "how-it-works", key: "howItWorks" },
        ...(SHOW_PRICING ? [{ path: "pricing", key: "pricing" } as const] : []),
      ]),
    },
    {
      id: "company",
      title: columns.company,
      links: labelled(lang, [
        { path: "about", key: "about" },
        { path: "trust-safety", key: "trustSafety" },
        { path: "contact", key: "contact" },
      ]),
    },
    {
      id: "legal",
      title: columns.legal,
      links: [
        ...labelled(lang, [{ path: "imprint", key: "imprint" }]),
        { path: "legal/privacy-policy", label: documents.privacyPolicy },
        { path: "legal/terms-of-service", label: documents.termsOfService },
        { path: "legal/cookie-policy", label: documents.cookiePolicy },
        ...labelled(lang, [{ path: LEGAL_INDEX_PATH, key: "allLegalDocuments" }]),
      ],
    },
  ];
}

// The small line at the foot of the signed-in area.
export function appFooterLinks(lang: string): Labelled[] {
  return labelled(lang, [
    { path: "legal/terms-of-service", key: "terms" },
    { path: "legal/privacy-policy", key: "privacy" },
    { path: "imprint", key: "imprint" },
    { path: LEGAL_INDEX_PATH, key: "allLegalDocuments" },
  ]);
}

type LegalGroup = { title: string; links: Labelled[] };
type GroupKey = keyof ReturnType<typeof navigationMessages>["legalGroups"];
type GroupSource = { group: GroupKey; links: readonly { path: string; document?: DocumentKey; key?: LinkKey }[] };

function legalGroupsOf(lang: string, sources: readonly GroupSource[]): LegalGroup[] {
  const { legalGroups: titles, documents, links: labels } = navigationMessages(lang);
  return sources.map(({ group, links }) => ({
    title: titles[group],
    links: links.map(({ path, document, key }) => ({ path, label: document ? documents[document] : key ? labels[key] : path })),
  }));
}

// The Imprint and the legal pages of Phase 1, as the index of legal documents lists them. Whether a legal page exists is
// decided by the database (a published version of its slug), not by this list: the list only says which of them the
// index links to.
const legalGroupSources: readonly GroupSource[] = [
  {
    group: "legal",
    links: [
      { path: "imprint", key: "imprint" },
      { path: "legal/terms-of-service", document: "termsOfService" },
      { path: "legal/privacy-policy", document: "privacyPolicy" },
      { path: "legal/cookie-policy", document: "cookiePolicy" },
    ],
  },
  {
    group: "rulesAndDisputes",
    links: [
      { path: "legal/platform-rules", document: "platformRules" },
      { path: "legal/acceptable-use-policy", document: "acceptableUsePolicy" },
      { path: "legal/complaints-and-dispute-process", document: "complaintsAndDisputeProcess" },
      { path: "legal/account-suspension-and-termination-rules", document: "accountSuspensionRules" },
    ],
  },
  {
    group: "billingAndRoles",
    links: [
      { path: BILLING_TERMS_PATH, document: "billingTerms" },
      { path: "legal/employer-terms", document: "employerTerms" },
      { path: "legal/worker-terms", document: "workerTerms" },
    ],
  },
];

export function legalGroups(lang: string): LegalGroup[] {
  return legalGroupsOf(lang, legalGroupSources);
}

const slugsOf = (groups: readonly GroupSource[]) =>
  groups.flatMap(({ links }) => links).flatMap(({ path }) => (path.startsWith("legal/") ? [path.slice("legal/".length)] : []));

// The slugs of the legal pages that the index links to; the sitemap asks the database which of them are published.
export const legalSlugs = slugsOf(legalGroupSources);

export const IMMIGRATION_DISCLAIMER_PATH = "legal/immigration-disclaimer";

// The partner legal documents of Phase 2 (FR-S4). Their pages exist, and the index lists them, only while release 2a
// (release_partner_directories) is on: until then they are drafts about features nobody can use, so they are not
// published to visitors or to the sitemap.
const partnerLegalGroupSources: readonly GroupSource[] = [
  {
    group: "partnerNetwork",
    links: [
      { path: "legal/partner-terms", document: "partnerTerms" },
      { path: "legal/recruitment-company-terms", document: "recruitmentCompanyTerms" },
      { path: "legal/staffing-company-terms", document: "staffingCompanyTerms" },
      { path: "legal/employer-pays-commitment", document: "employerPaysCommitment" },
    ],
  },
  {
    group: "partnerData",
    links: [
      { path: "legal/partner-dpa", document: "partnerDpa" },
      { path: "legal/worker-visibility-consent", document: "workerVisibilityConsent" },
      { path: IMMIGRATION_DISCLAIMER_PATH, document: "immigrationDisclaimer" },
    ],
  },
];

export function partnerLegalGroups(lang: string): LegalGroup[] {
  return legalGroupsOf(lang, partnerLegalGroupSources);
}

export const partnerLegalSlugs = slugsOf(partnerLegalGroupSources);

// How Find Partners orders its results (NFR-C8, V77): a page of the code, not a legal document, so it has no version. It
// exists, and the index of legal documents and the sitemap name it, only while release 2a is on.
export const RANKING_PATH = "legal/ranking";

export function rankingGroup(lang: string): LegalGroup {
  return legalGroupsOf(lang, [{ group: "searchAndRanking", links: [{ path: RANKING_PATH, document: "ranking" }] }])[0];
}

// The pages of the releases that are on, for the sitemap: the network pages of the menu and the ranking page.
export function releasedPagePaths(released: readonly ReleaseSwitch[]): string[] {
  const network = networkFeatures.filter(({ release }) => released.includes(release)).map(({ path }) => path);
  return released.includes("release_partner_directories") ? [...network, FOR_PARTNERS_PATH, RANKING_PATH] : network;
}
