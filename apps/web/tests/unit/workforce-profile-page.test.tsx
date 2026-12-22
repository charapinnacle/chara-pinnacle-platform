import { prerender } from "react-dom/static";
import { beforeEach, describe, expect, it, vi } from "vitest";

const requireOrgRoleMock = vi.hoisted(() => vi.fn());
const releasedMock = vi.hoisted(() => vi.fn());
const commitmentMock = vi.hoisted(() => vi.fn());
const licencesMock = vi.hoisted(() => vi.fn());
const listingsMock = vi.hoisted(() => vi.fn());
const promptsMock = vi.hoisted(() => vi.fn());
const countsMock = vi.hoisted(() => vi.fn());
const moderationMock = vi.hoisted(() => vi.fn());
const appealMock = vi.hoisted(() => vi.fn());
const notFoundMock = vi.hoisted(() =>
  vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
);

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ notFound: notFoundMock, useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/dal/session", () => ({ requireOrgRole: requireOrgRoleMock }));
vi.mock("@/lib/dal/release", () => ({ isReleased: releasedMock }));
vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));
vi.mock("@/lib/dal/organizations", () => ({ getOrganizationProfile: async () => ({ country: "PH" }) }));
vi.mock("@/lib/dal/geographies", () => ({
  getOrganizationGeographies: async () => ({ sourcesFrom: ["NP", "PH"], servesMarket: ["DE"] }),
}));
vi.mock("@/lib/dal/usage", () => ({ getUsagePrompts: promptsMock, getUnenforcedAllowances: async () => ({ markets: null }) }));
vi.mock("@/lib/actions/limits", () => ({ recordLimitPrompt: vi.fn() }));
vi.mock("@/lib/dal/partner-terms", () => ({
  getOwnStandardTerms: async () => ({
    feeModel: "fee_per_hire",
    feeAmount: 1500,
    feeCurrency: "EUR",
    guaranteeDays: 90,
    minAssignmentWeeks: null,
    note: null,
  }),
  getOwnTrackRecord: async () => ({ placementsLastYear: 120, countriesPlaced: ["DE"] }),
  getPublicTermsAndRecord: async () => ({
    terms: null,
    record: { placementsLastYear: 120, countriesPlaced: [{ code: "DE", name: "Germany" }], platformHires: 2 },
  }),
}));
vi.mock("@/lib/actions/partner-terms", () => ({ saveStandardTerms: vi.fn(), saveTrackRecord: vi.fn() }));
vi.mock("@/lib/dal/reference", () => ({
  getCurrencies: async () => [{ code: "EUR", name: "Euro" }],
  getCountries: async () => [
    { code: "DE", name: "Germany" },
    { code: "NP", name: "Nepal" },
    { code: "PH", name: "Philippines" },
  ],
  getOccupations: async () => [
    { code: "7126", label: "Plumbers and pipe fitters", synonyms: [] },
    { code: "7212", label: "Welders and flame cutters", synonyms: ["welder"] },
  ],
  getIndustries: async () => [
    { code: "C", name: "Manufacturing" },
    { code: "F", name: "Construction" },
  ],
  getLanguages: async () => [
    { code: "ar", name: "Arabic" },
    { code: "en", name: "English" },
  ],
}));
vi.mock("@/lib/actions/geographies", () => ({ saveOrganizationGeographies: vi.fn() }));
vi.mock("@/lib/dal/workforce-offer", async () => ({
  ...(await vi.importActual<typeof import("@/lib/dal/workforce-offer")>("@/lib/dal/workforce-offer")),
  getPartnerKind: async () => "recruitment",
  getWorkforceOffer: async () => ({
    occupations: ["7212"],
    industries: ["C", "F"],
    languages: ["ar"],
    recruitmentType: "international",
    serviceTypes: ["staffing", "temporary"],
    sizeBand: "50_249",
    foundedYear: 2019,
  }),
}));
vi.mock("@/lib/actions/workforce-offer", () => ({ saveWorkforceOffer: vi.fn() }));
vi.mock("@/lib/dal/commitment", () => ({ getCommitmentBlock: commitmentMock }));
vi.mock("@/lib/actions/commitment", () => ({ acceptCommitment: vi.fn(), acceptUpdatedCommitment: vi.fn() }));
// The owner's form loads when the dialog opens; static markup renders it in place so the dialog's content is read whole.
vi.mock("next/dynamic", async () => {
  const { CommitmentForm } = await import("@/components/organization/commitment-form");
  return { default: (loader: () => unknown) => (String(loader).includes("commitment-form") ? CommitmentForm : () => null) };
});
vi.mock("@/lib/dal/partner-profile", () => ({ getPartnerProfileModeration: moderationMock }));
vi.mock("@/lib/dal/appeals", () => ({ listMyAppeals: appealMock }));
vi.mock("@/lib/actions/appeals", () => ({ submitAppeal: vi.fn() }));
vi.mock("@/lib/dal/licences", () => ({
  getPartnerLicences: licencesMock,
  getLicenceSettings: async () => ({ patterns: {}, maxYears: 20 }),
}));
vi.mock("@/lib/actions/licences", () => ({
  saveLicence: vi.fn(),
  deleteLicence: vi.fn(),
  startEvidenceUpload: vi.fn(),
  getEvidenceDownload: vi.fn(),
}));

vi.mock("@/lib/dal/workforce-availability", () => ({
  getWorkforceListings: listingsMock,
  getListingCounts: countsMock,
  getAvailabilityRules: async () => ({ staleDays: 60, reminderDays: 30, maxDays: 730 }),
}));
vi.mock("@/lib/actions/workforce-availability", () => ({
  saveListing: vi.fn(),
  confirmListing: vi.fn(),
  deleteListing: vi.fn(),
}));

const { default: WorkforceProfilePage } = await import("@/app/[lang]/(app)/org/[slug]/workforce-profile/page");

async function render() {
  const page = await WorkforceProfilePage({
    params: Promise.resolve({ lang: "en", slug: "manila-skills" }),
    searchParams: Promise.resolve({}),
  });
  const { prelude } = await prerender(page);
  return (await new Response(prelude).text()).replace(/<!-- -->/g, "");
}

// The prompts of the limits that apply (null: no limit applies), on the Basic plan.
function prompts(limits: Record<string, number | null>) {
  return Object.fromEntries(
    Object.entries(limits).map(([limitKey, limit]) => [
      limitKey,
      limit === null
        ? null
        : { limitKey, used: 0, limit, resetsAt: null, planName: "Basic", comparison: "Professional includes 50 workforce listings; Enterprise has no limit." },
    ]),
  );
}

const organization = (role: string, type = "staffing_company", suspended = false) => ({
  organization: { id: "org-1", slug: "manila-skills", displayName: "Manila Staff", type, role, suspended },
});

const block = (outdated: boolean) => ({
  outdated,
  title: "Employer-pays commitment",
  version: 2,
  changeSummary: "Fees for travel are named.",
  publishedAt: "2026-11-10T00:00:00Z",
  isDraft: false,
});

beforeEach(() => {
  vi.clearAllMocks();
  releasedMock.mockResolvedValue(true);
  requireOrgRoleMock.mockResolvedValue(organization("owner"));
  commitmentMock.mockResolvedValue(null);
  licencesMock.mockResolvedValue([]);
  listingsMock.mockResolvedValue([]);
  promptsMock.mockResolvedValue(prompts({ markets: 3, listed_occupations: 10, workforce_listings: null }));
  countsMock.mockResolvedValue({ occupations: {}, countries: {} });
  moderationMock.mockResolvedValue({ state: "visible", decision: null });
  appealMock.mockReset();
});

function decision(over: Record<string, unknown> = {}) {
  return {
    id: 4,
    targetType: "partner_profile",
    targetId: "org-1",
    action: "content_hidden",
    title: "Manila Skills",
    organizationId: "org-1",
    organizationName: "Manila Skills",
    orgSlug: "manila-skills",
    reasons: "Claims of placements never made.",
    decidedAt: "2026-10-20T09:00:00+00:00",
    appealUntil: "2099-04-20T09:00:00+00:00",
    inEffect: true,
    canAppeal: false,
    targetDays: 7,
    appeal: null,
    ...over,
  };
}

describe("the workforce profile page (FR-K1, FR-K2)", () => {
  it("does not exist while release 2a is off", async () => {
    releasedMock.mockResolvedValue(false);
    await expect(render()).rejects.toThrow("NOT_FOUND");
    expect(requireOrgRoleMock).not.toHaveBeenCalled();
  });

  it("links to the boost page while the boosts are released, and not before", async () => {
    expect(await render()).toContain('href="/en/org/manila-skills/boost"');
    releasedMock.mockImplementation((key: string) => Promise.resolve(key !== "release_boosts"));
    expect(await render()).not.toContain("/en/org/manila-skills/boost");
  });

  it("opens to the members of a partner only, owners and admins at aal2", async () => {
    await render();
    expect(requireOrgRoleMock).toHaveBeenCalledWith("en", "manila-skills", "member", { hideFromOutsiders: true, partner: true });
  });

  it("lets the owner change the countries, with the saved ones as chips and the limit", async () => {
    const html = await render();
    expect(html).toContain(">Workforce profile</h1>");
    expect(html).toContain(">Where you serve</h2>");
    expect(html).toMatch(/<dd[^>]*>Philippines<\/dd>/);
    expect(html).toContain('aria-label="Remove Nepal"');
    expect(html).toContain('aria-label="Remove Germany"');
    expect(html).toContain("Where do you supply workers for?");
    expect(html).toContain(">1 of 3 countries</p>");
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Save countries<\/button>/);
  });

  it("lets the owner change what the company offers, with the saved values filled in (FR-K2 AC1, AC7, AC10)", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("owner", "recruitment_company"));
    const html = await render();
    expect(html).toContain(">What you offer</h2>");
    expect(html).toContain('aria-label="Remove Welders and flame cutters"');
    expect(html).toContain(">1 of 10 occupations</p>");
    expect(html).toContain('aria-label="Remove Manufacturing"');
    expect(html).toContain('aria-label="Remove Arabic"');
    expect(html).toMatch(/<legend[^>]*>Recruitment type<\/legend>/);
    expect(html).toMatch(/<input[^>]*type="radio"[^>]*checked="" value="international"/);
    expect(html).toContain("We also supply staff (staffing)");
    expect(html).toMatch(/<legend[^>]*>Staffing types \(choose at least one\)<\/legend>/);
    expect(html).toMatch(/<option value="50_249" selected="">50 to 249 people<\/option>/);
    expect(html).toMatch(/<input[^>]*value="2019"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Save what you offer<\/button>/);
  });

  it("shows one section at a time, chosen from tabs that say each section's state", async () => {
    const html = await render();
    expect(html).toContain('role="tablist" aria-label="Sections of the workforce profile"');
    expect(html.match(/role="tabpanel"/g)).toHaveLength(6);
    expect(html.match(/role="tabpanel"[^>]*hidden=""/g), "only the first section is open").toHaveLength(5);
    expect(html).toMatch(/role="tab"[^>]*aria-selected="true"[^>]*>.*?Where you serve<span class="sr-only">, done<\/span>/);
  });

  it("lets the owner state the standard terms and the track record, next to the hires counted on the platform", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("owner", "recruitment_company"));
    const html = await render();
    expect(html).toContain(">Standard terms</h2>");
    expect(html).toMatch(/<input[^>]*type="radio"[^>]*checked="" value="fee_per_hire"/);
    expect(html).toMatch(/<input[^>]*value="90"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Save standard terms<\/button>/);
    expect(html).toContain(">Track record</h2>");
    expect(html).toContain("Hires through Chara Pinnacle: 2");
    expect(html).toMatch(/<input[^>]*value="120"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Save track record<\/button>/);
  });

  it("shows a member the countries without a form", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("member", "recruitment_company"));
    const html = await render();
    expect(html).not.toContain("<form");
    expect(html).toMatch(/<dt[^>]*>Where do you source workers from\?<\/dt><dd[^>]*>Nepal, Philippines<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Where do you recruit for\?<\/dt><dd[^>]*>Germany<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Occupations<\/dt><dd[^>]*>Welders and flame cutters<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Industries<\/dt><dd[^>]*>Manufacturing, Construction<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Recruitment type<\/dt><dd[^>]*>International<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Staffing types<\/dt><dd[^>]*>Temporary<\/dd>/);
    expect(html).toMatch(/<dt[^>]*>Year founded<\/dt><dd[^>]*>2019<\/dd>/);
    expect(html).toContain("EUR 1,500.00 per hire");
    expect(html).toContain("120 workers placed in the last 12 months");
  });

  it("says a suspended partner's details are not available", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("owner", "staffing_company", true));
    expect(await render()).toContain("This organisation is suspended, so its details are not available.");
  });

  it("FR-S1 AC12: shows every member the badge and the statement of reasons of a hidden profile, and nothing while it is visible", async () => {
    expect(await render()).not.toContain("Hidden by moderation");
    expect(moderationMock).toHaveBeenCalledWith("org-1");
    moderationMock.mockResolvedValue({ state: "hidden", decision: { id: 4, reasons: "Claims of placements never made.", decidedAt: "2026-10-20T09:00:00+00:00" } });
    for (const role of ["owner", "member"]) {
      requireOrgRoleMock.mockResolvedValue(organization(role));
      appealMock.mockResolvedValue(decision({ canAppeal: role === "owner" }));
      const html = await render();
      expect(html).toContain("Hidden by moderation");
      expect(html).toContain("Claims of placements never made.");
      expect(appealMock).toHaveBeenCalledWith(4);
      expect(html.includes(">Appeal</button>")).toBe(role === "owner");
      expect(html).not.toContain("complaints-and-dispute-process");
    }
  });

  it("FR-S1 AC12: shows every member that an appeal is under review, without the Appeal button", async () => {
    moderationMock.mockResolvedValue({ state: "hidden", decision: { id: 4, reasons: "Claims of placements never made.", decidedAt: "2026-10-20T09:00:00+00:00" } });
    appealMock.mockResolvedValue(
      decision({ appeal: { id: 9, status: "open", grounds: "Our placements are documented.", lodgedAt: "2026-10-21T09:00:00+00:00", dueAt: "2026-10-28T09:00:00+00:00", reasons: null, decidedAt: null } }),
    );
    const html = await render();
    expect(html).toContain("Appeal under review");
    expect(html).toContain("28 October 2026");
    expect(html).not.toContain(">Appeal</button>");
  });

  it("says nothing about the commitment while the current version is accepted", async () => {
    const html = await render();
    expect(html).not.toContain("commitment");
    expect(commitmentMock).toHaveBeenCalledWith("org-1");
  });

  it("FR-J3 AC4: opens the owner's dialog on an outdated commitment and tells an admin and a member what waits on it", async () => {
    commitmentMock.mockResolvedValue(block(true));
    let html = await render();
    expect(html).toMatch(/<div[^>]*role="status"[^>]*>.*The employer-pays commitment has changed\. Accept the updated version/);
    expect(html).toContain("Review and accept");
    expect(html).toMatch(/<dialog[^>]*>.*The employer-pays commitment has changed.*What changed:.*Fees for travel are named\./);
    expect(html).toContain("We charge workers no recruitment fees or related costs");

    for (const role of ["admin", "member"]) {
      requireOrgRoleMock.mockResolvedValue(organization(role));
      html = await render();
      expect(html).toMatch(
        /<div[^>]*role="status"[^>]*>.*Your owner needs to accept the updated commitment before you can respond to job orders or submit candidates\./,
      );
      expect(html).not.toContain("Review and accept");
      expect(html).not.toContain("What changed:");
    }
  });

  it("FR-J3: asks for the commitment after a transfer of ownership, when the new owner has accepted no version", async () => {
    commitmentMock.mockResolvedValue(block(false));
    let html = await render();
    expect(html).toContain("Accept the employer-pays commitment so that your company can respond to job orders and submit candidates.");
    expect(html).toContain("Review and accept");
    expect(html).not.toContain("What changed:");
    requireOrgRoleMock.mockResolvedValue(organization("member"));
    html = await render();
    expect(html).toContain("Your owner needs to accept the employer-pays commitment before you can respond to job orders");
  });
});

const licence = (id: string, country: string, status: "current" | "expired", validUntil: string) => ({
  id,
  country,
  issuingAuthority: "Department of Migrant Workers",
  licenceNumber: `DMW-${id}`,
  validUntil,
  status,
  evidence: id === "a" ? { mime: "application/pdf", sizeBytes: 2_097_152, status: "skipped" } : null,
});

describe("the licences of the workforce profile page (FR-J2)", () => {
  it("AC11: shows the owner the empty state with the button that adds the first licence", async () => {
    const html = await render();
    expect(html).toContain(">Licences</h2>");
    expect(html).toContain("No licences added yet");
    expect(html).toMatch(/<button[^>]*>Add a licence<\/button>/);
    expect(licencesMock).toHaveBeenCalledWith("org-1");
  });

  it("AC1, AC11: lists the entries as given, the expired one marked, each seen only by staff", async () => {
    licencesMock.mockResolvedValue([
      licence("b", "DE", "expired", "2026-10-01"),
      licence("a", "PH", "current", "2028-03-15"),
    ]);
    const html = await render();
    expect(html.indexOf(">Germany</h3>")).toBeLessThan(html.indexOf(">Philippines</h3>"));
    expect(html).toMatch(/>Germany<\/h3><span[^>]*>Expired<\/span>/);
    expect(html).toContain(">DMW-a</span></dd>");
    expect(html).toContain(">15 March 2028</dd>");
    expect(html).toContain(">2 MB - File received</dd>");
    expect(html.match(/Seen only by Chara Pinnacle staff until verification is available<\/p>/g)).toHaveLength(2);
    expect(html).toContain("Edit<span class=\"sr-only\"> the licence for Philippines</span>");
    expect(html).toContain("Delete<span class=\"sr-only\"> the licence for Germany</span>");
    expect(html).toContain("Download<span class=\"sr-only\"> the document for Philippines</span>");
    expect(html).not.toContain("the document for Germany");
  });

  it("AC4: shows a member the entries without any button that changes them", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("member", "recruitment_company"));
    licencesMock.mockResolvedValue([licence("a", "PH", "current", "2028-03-15")]);
    const html = await render();
    expect(html).toContain(">DMW-a</span></dd>");
    expect(html).not.toContain("Add a licence");
    expect(html).not.toContain("Edit<span");
    expect(html).not.toContain("Download<span");
    licencesMock.mockResolvedValue([]);
    expect(await render()).toContain("Your owner or an administrator adds the licences of your company.");
  });
});

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();
const listing = (id: string, occupation: string, country: string, confirmedAt: string) => ({
  id,
  occupation,
  country,
  available: 120,
  monthlyCapacity: 40,
  availableFrom: "2027-03-01",
  confirmedAt,
});

describe("the availability of the workforce profile page (FR-K3)", () => {
  it("AC1: shows the owner the empty state with the button that adds the first listing, and the staleness period", async () => {
    const html = await render();
    expect(html).toContain(">Available workforce</h2>");
    expect(html).toContain("Signed-in users see each listing confirmed within the last 60 days");
    expect(html).toContain("No availability listed yet");
    expect(html).toMatch(/<button[^>]*>Add a listing<\/button>/);
    expect(listingsMock).toHaveBeenCalledWith("org-1");
    expect(promptsMock).toHaveBeenCalledWith("org-1", "staffing_company", ["markets", "listed_occupations"], "en");
    expect(promptsMock).toHaveBeenCalledWith("org-1", "staffing_company", ["workforce_listings"], "en");
  });

  it("AC1, AC10: lists each listing with its numbers and when it was confirmed, marks the stale one and names it in its buttons", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("admin", "recruitment_company"));
    listingsMock.mockResolvedValue([
      listing("b", "7212", "NP", daysAgo(65)),
      listing("c", "7212", "PH", daysAgo(50)),
      listing("a", "7212", "PH", daysAgo(0)),
    ]);
    const html = await render();
    expect(html).toMatch(/>Welders and flame cutters, Nepal<\/h3><span[^>]*>Hidden from search<\/span>/);
    expect(html).toContain(">120 candidates ready, 40 per month, from 1 March 2027</p>");
    expect(html).toMatch(/Confirmed 65 days ago, on [^<]+\. Confirm to show it again\.<\/p>/);
    expect(html).toMatch(/Confirmed 50 days ago, on [^<]+\. Confirm within 10 days to stay visible\.<\/p>/);
    expect(html).toContain(">Confirmed today.</p>");
    expect(html).toContain('Confirm<span class="sr-only normal-case"> the listing for Welders and flame cutters from Nepal</span>');
    expect(html).toContain('Edit<span class="sr-only"> the listing for Welders and flame cutters from Philippines</span>');
    expect(html).toContain('Delete<span class="sr-only"> the listing for Welders and flame cutters from Nepal</span>');
  });

  it("AC3: shows the plan limit and, once it is reached, the upgrade prompt with the plans compared and the billing link instead of the add button", async () => {
    promptsMock.mockResolvedValue(prompts({ markets: 3, listed_occupations: 10, workforce_listings: 10 }));
    listingsMock.mockResolvedValue([listing("a", "7212", "PH", daysAgo(0))]);
    let html = await render();
    expect(html).toContain("1 of 10 listings.");
    expect(html).toMatch(/<button[^>]*>Add a listing<\/button>/);
    promptsMock.mockResolvedValue(prompts({ markets: 3, listed_occupations: 10, workforce_listings: 1 }));
    html = await render();
    expect(html).toContain("1 of 1 workforce listing on your Basic plan.");
    expect(html).toContain("Professional includes 50 workforce listings; Enterprise has no limit.");
    // The billing page sells the partner plans of the type (V15).
    expect(html).toMatch(/<a [^>]*href="\/en\/org\/manila-skills\/billing"[^>]*>Upgrade your plan<\/a>/);
    expect(html).not.toContain("Add a listing");
  });

  it("counts the listings per code for the profile forms' warning, but not for a member, who has no form", async () => {
    await render();
    expect(countsMock).toHaveBeenCalledWith("org-1");
    countsMock.mockClear();
    requireOrgRoleMock.mockResolvedValue(organization("member", "recruitment_company"));
    await render();
    expect(countsMock).not.toHaveBeenCalled();
  });

  it("AC4: shows a member the listings without any button that changes them", async () => {
    requireOrgRoleMock.mockResolvedValue(organization("member", "recruitment_company"));
    listingsMock.mockResolvedValue([listing("a", "7212", "PH", daysAgo(3))]);
    const html = await render();
    expect(html).toContain("Confirmed 3 days ago");
    expect(html).not.toContain("Add a listing");
    expect(html).not.toContain("Confirm<span");
    listingsMock.mockResolvedValue([]);
    expect(await render()).toContain("Your owner or an administrator lists the workers your company can supply.");
  });
});
