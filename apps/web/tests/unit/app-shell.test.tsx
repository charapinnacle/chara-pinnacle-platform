import { isValidElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AppLayout from "@/app/[lang]/(app)/layout";
import OnboardingLayout from "@/app/[lang]/(onboarding)/layout";
import { AppNav } from "@/components/layout/app-nav";
import { FooterLinks } from "@/components/layout/footer-links";
import { appFooterLinks } from "@/lib/public/navigation";
import type { NavOrganization } from "@/lib/app/navigation";

const navigation = vi.hoisted(() => ({ pathname: "/en/dashboard/worker", org: null as string | null }));
const userMock = vi.hoisted(() => vi.fn());
const organizationsMock = vi.hoisted(() => vi.fn());
const releasedMock = vi.hoisted(() => vi.fn());
const unreadMock = vi.hoisted(() => vi.fn());
const unreadMessagesMock = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
  useSearchParams: () => new URLSearchParams(navigation.org ? { org: navigation.org } : {}),
}));
vi.mock("@/lib/actions/login", () => ({ signOut: vi.fn() }));
vi.mock("@/lib/dal/session", () => ({ getCurrentUser: userMock }));
vi.mock("@/lib/dal/organizations", () => ({ getMyOrganizations: organizationsMock }));
vi.mock("@/lib/dal/account", () => ({ getAccountName: async () => null }));
vi.mock("@/lib/dal/team", () => ({ listMyInvitations: async () => [] }));
vi.mock("@/lib/actions/team", () => ({ acceptInvitationById: vi.fn() }));
vi.mock("@/lib/dal/release", () => ({ isReleased: releasedMock }));
vi.mock("@/lib/dal/notifications", () => ({ getUnreadNotificationCount: unreadMock }));
vi.mock("@/lib/actions/notifications", () => ({ fetchUnreadNotificationCount: vi.fn() }));
vi.mock("@/lib/dal/messaging", () => ({ getUnreadMessageCounts: unreadMessagesMock }));
vi.mock("@/lib/actions/messaging", () => ({ fetchUnreadMessageCounts: vi.fn(), fetchLatestMessages: vi.fn() }));

const acme: NavOrganization = { slug: "acme", displayName: "Acme Bau", role: "owner", roleLabel: "Owner", suspended: false };
const beta: NavOrganization = { slug: "beta", displayName: "Beta GmbH", role: "member", roleLabel: "Member", suspended: false };

function nav(props: Partial<Parameters<typeof AppNav>[0]> = {}, pathname = "/en/dashboard/worker", org: string | null = null) {
  navigation.pathname = pathname;
  navigation.org = org;
  return renderToStaticMarkup(<AppNav homeHref="/en/dashboard/worker" lang="en" name="ana@example.test" accountKind="worker" organizations={[]} {...props} />);
}

const mainLabels = (html: string) => {
  const main = /<nav aria-label="Main"[^>]*>(.*?)<\/nav>/.exec(html)?.[1] ?? "";
  return [...main.matchAll(/<a [^>]*>.*?<span[^>]*>([^<]*)<\/span><\/a>/g)].map((match) => match[1]);
};

const menu = (html: string) => /<dialog .*<\/dialog>/.exec(html)?.[0] ?? "";

describe("the header of the signed-in area", () => {
  it("offers a candidate the five pages, marks the current one and shows the account with its role", () => {
    const html = nav({}, "/en/applications");
    expect(mainLabels(html)).toEqual(["Dashboard", "Find jobs", "Saved", "Applications", "Passport"]);
    expect(html).toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Applications<\/span><\/a>/);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain("ana@example.test");
    expect(html).toContain("Worker");
    expect(html).toMatch(/<a [^>]*href="\/en\/passport"[^>]*>Edit profile<\/a>/);
    expect(html).toMatch(/<a [^>]*href="\/en\/settings"[^>]*>Settings<\/a>/);
    expect(html).toContain("Log out");
  });

  it("opens the menu with a link to its panel until JavaScript takes over", () => {
    const html = nav();
    expect(html).toMatch(/<a href="#site-menu" class="[^"]*\blg:hidden\b[^"]*">.*?Menu<\/span><\/a>/);
    expect(html).toMatch(/<dialog id="site-menu"[^>]*class="[^"]*\btarget:flex\b/);
    expect(menu(html)).toMatch(/>Settings<\/span><\/a>/);
  });

  it("leaves an account link out of the menu when the page is already among its links", () => {
    expect(menu(nav())).not.toContain("Edit profile");
    expect(menu(nav()).match(/href="\/en\/passport"/g)).toHaveLength(1);
    expect(menu(nav({}, "/en/consent")), "the consent page has no page links").toContain("Edit profile");
  });

  it("offers an owner Billing and a member not, for the organisation in the address", () => {
    expect(mainLabels(nav({ accountKind: "company", organizations: [acme] }, "/en/org/acme/jobs"))).toEqual([
      "Dashboard",
      "Vacancies",
      "Applicants",
      "Team",
      "Billing",
    ]);
    expect(mainLabels(nav({ accountKind: "company", organizations: [beta] }, "/en/org/beta/jobs"))).toEqual([
      "Dashboard",
      "Vacancies",
      "Applicants",
      "Team",
    ]);
  });

  it("shows the switcher only for a person in more than one organisation, and the role of the organisation worked in", () => {
    const one = nav({ accountKind: "company", organizations: [acme] });
    expect(one).not.toContain("Your organisations");
    const two = nav({ accountKind: "company", organizations: [acme, beta] }, "/en/dashboard/employer", "beta");
    expect(two).toContain("Your organisations");
    expect(two).toMatch(/aria-current="true"[^>]*>Beta GmbH</);
    expect(two).toContain("Member");
    expect(mainLabels(two)).not.toContain("Billing");
    expect(two).toContain('href="/en/settings?org=beta"');
    expect(one).toContain('href="/en/settings"');
  });

  it("keeps the links, the organisations and the account in the menu panel below 1024 px, where a partner's row would not fit", () => {
    const html = nav({ accountKind: "company", organizations: [acme, beta] }, "/en/dashboard/employer", "acme");
    for (const text of ["Vacancies", "Your organisations", "Beta GmbH", "Settings", "Log out"]) expect(menu(html)).toContain(text);
    expect(html).toMatch(/<div class="[^"]*\bhidden lg:block\b[^"]*"><button[^>]*>.*?Account/);
    expect(html).not.toMatch(/\bmd:/);
  });

  it("offers an employer Settings and no Edit profile", () => {
    const html = nav({ accountKind: "company", organizations: [acme] });
    expect(html).toMatch(/<a [^>]*href="\/en\/settings"[^>]*>Settings<\/a>/);
    expect(html).not.toContain("Edit profile");
  });

  it("offers nothing to a suspended organisation, and no page link on the consent page or to an account without a kind", () => {
    expect(mainLabels(nav({ accountKind: "company", organizations: [{ ...acme, suspended: true }] }))).toEqual([]);
    expect(mainLabels(nav({}, "/en/consent"))).toEqual([]);
    const html = nav({ accountKind: null });
    expect(mainLabels(html)).toEqual([]);
    expect(html).toContain("Log out");
    expect(html).not.toContain("Settings");
  });
});

type ShellProps = {
  homeHref: string;
  headerActions: ReactElement<Parameters<typeof AppNav>[0]> | null;
  footerLinks: ReactElement;
};

async function shell(): Promise<ShellProps> {
  const tree = await AppLayout({ children: null, params: Promise.resolve({ lang: "en" }) });
  if (!isValidElement<ShellProps>(tree)) throw new Error("The layout did not return an element");
  return tree.props;
}

const user = { id: "u1", email: "ana@example.test", aal: "aal1", intendedAccountKind: null, suspended: false };

describe("the layout of the signed-in area", () => {
  beforeEach(() => {
    userMock.mockReset();
    organizationsMock.mockReset();
    releasedMock.mockReset().mockResolvedValue(false);
    unreadMock.mockReset();
    unreadMessagesMock.mockReset().mockResolvedValue([]);
  });

  it("shows no notification bell while the in-app notifications are not released (FR-T1)", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    const props = await shell();
    expect(props.headerActions?.props.notifications).toBeNull();
    expect(releasedMock).toHaveBeenCalledWith("release_partner_directories");
    expect(unreadMock).not.toHaveBeenCalled();
  });

  it("gives a worker and a company user the bell with the unread count once released (FR-T1 AC9)", async () => {
    releasedMock.mockResolvedValue(true);
    unreadMock.mockResolvedValue(4);
    for (const accountKind of ["worker", "company"] as const) {
      userMock.mockResolvedValue({ ...user, accountKind });
      organizationsMock.mockResolvedValue([]);
      const props = await shell();
      expect(props.headerActions?.props.notifications).toEqual({ userId: "u1", initialUnread: 4 });
      const html = renderToStaticMarkup(props.headerActions);
      expect(html).toMatch(/<a aria-label="Notifications, 4 unread"[^>]*href="\/en\/notifications"/);
    }
  });

  it("leaves the bell out, and keeps the header, when the unread count cannot be read", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    releasedMock.mockResolvedValue(true);
    unreadMock.mockRejectedValue(new Error("The unread notifications could not be counted"));
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    const props = await shell();
    expect(props.headerActions?.props.notifications).toBeNull();
    expect(renderToStaticMarkup(props.headerActions)).toContain("Log out");
    expect(logged).toHaveBeenCalledOnce();
    logged.mockRestore();
  });

  it("gives an account whose kind is not chosen no bell", async () => {
    releasedMock.mockResolvedValue(true);
    userMock.mockResolvedValue({ ...user, accountKind: null });
    const props = await shell();
    expect(props.headerActions?.props.notifications).toBeNull();
    expect(releasedMock).not.toHaveBeenCalled();
  });

  it("sends a candidate's logo to the worker dashboard and reads no organisations", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    const props = await shell();
    expect(props.homeHref).toBe("/en/dashboard/worker");
    expect(props.headerActions?.props).toMatchObject({ accountKind: "worker", organizations: [], name: "ana@example.test" });
    expect(organizationsMock).not.toHaveBeenCalled();
  });

  it("gives an employer the organisations with the label of their role and the employer dashboard as home", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: "company" });
    organizationsMock.mockResolvedValue([
      { id: "o1", slug: "acme", displayName: "Acme Bau", type: "employer", role: "owner", suspended: false },
      { id: "o2", slug: "beta", displayName: "Beta GmbH", type: "employer", role: "admin", suspended: true },
    ]);
    const props = await shell();
    expect(props.homeHref).toBe("/en/dashboard/employer");
    expect(props.headerActions?.props.organizations).toEqual([
      { slug: "acme", displayName: "Acme Bau", role: "owner", roleLabel: "Employer · Owner", suspended: false },
      { slug: "beta", displayName: "Beta GmbH", role: "admin", roleLabel: "Employer · Administrator", suspended: true },
    ]);
    expect(organizationsMock).toHaveBeenCalledWith("u1");
  });

  it("FR-J1: gives a recruitment or staffing company its own links once release 2a is on, and the switch is read once", async () => {
    releasedMock.mockImplementation(async (key: string) => key === "release_partner_directories");
    unreadMock.mockResolvedValue(0);
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "owner", suspended: false },
      { id: "o4", slug: "staff", displayName: "Staff Co", type: "staffing_company", role: "member", suspended: false },
    ]);
    const props = await shell();
    expect(props.headerActions?.props.organizations).toEqual([
      { slug: "manila", displayName: "Manila Skills", role: "owner", roleLabel: "Recruitment company · Owner", suspended: false, partnerSegment: "recruitment", analytics: true },
      { slug: "staff", displayName: "Staff Co", role: "member", roleLabel: "Staffing company · Member", suspended: false, partnerSegment: "staffing", analytics: true },
    ]);
    expect(props.homeHref).toBe("/en/dashboard/recruitment");
    navigation.pathname = "/en/org/manila/members";
    const html = renderToStaticMarkup(props.headerActions);
    expect(html).toContain('href="/en/dashboard/recruitment?org=manila"');
    expect(html).toContain('href="/en/dashboard/staffing?org=staff"');
    expect(html).not.toContain("/en/dashboard/employer");
    expect(mainLabels(html)).toEqual(["Dashboard", "Workforce profile", "Analytics", "Team", "Billing"]);
    expect(html).toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Team<\/span><\/a>/);
    expect(html).not.toContain(">Vacancies<");
    navigation.pathname = "/en/org/staff/members";
    expect(mainLabels(renderToStaticMarkup(props.headerActions))).toEqual(["Dashboard", "Workforce profile", "Analytics", "Team"]);
  });

  it("FR-O1: adds Job orders (Invitations its tab) for a partner and Requirements for an employer while release 2b is on", async () => {
    releasedMock.mockImplementation(
      async (key: string) => key !== "release_candidate_submissions" && key !== "release_messaging" && key !== "release_find_workers",
    );
    unreadMock.mockResolvedValue(0);
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "member", suspended: false },
      { id: "o1", slug: "acme", displayName: "Acme Bau", type: "employer", role: "member", suspended: false },
    ]);
    const props = await shell();
    expect(releasedMock).toHaveBeenCalledWith("release_job_orders");
    navigation.pathname = "/en/org/manila/invitations";
    const html = renderToStaticMarkup(props.headerActions);
    expect(mainLabels(html)).toEqual(["Dashboard", "Job orders", "Find employers", "Responses", "Workforce profile", "Analytics", "Team"]);
    expect(html, "Job orders stays current on its Invitations tab").toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Job orders<\/span><\/a>/);
    navigation.pathname = "/en/org/acme/requirements";
    expect(mainLabels(renderToStaticMarkup(props.headerActions))).toEqual(["Dashboard", "Vacancies", "Applicants", "Requirements", "Analytics", "Team"]);
  });

  it("FR-O4: adds Submissions for a candidate, and to a partner's Responses as a tab, while candidate submissions are released", async () => {
    releasedMock.mockImplementation(async (key: string) => key !== "release_messaging" && key !== "release_find_workers");
    unreadMock.mockResolvedValue(0);
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    navigation.pathname = "/en/submissions";
    let html = renderToStaticMarkup((await shell()).headerActions);
    expect(mainLabels(html)).toContain("Submissions");
    expect(html).toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Submissions<\/span><\/a>/);
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "member", suspended: false },
    ]);
    navigation.pathname = "/en/org/manila/submissions";
    html = renderToStaticMarkup((await shell()).headerActions);
    expect(mainLabels(html)).toEqual(["Dashboard", "Job orders", "Find employers", "Responses", "Workforce profile", "Analytics", "Team"]);
    expect(html, "Responses stays current on its Submissions tab").toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Responses<\/span><\/a>/);
    releasedMock.mockImplementation(async (key: string) => key !== "release_candidate_submissions");
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    expect(mainLabels(renderToStaticMarkup((await shell()).headerActions))).not.toContain("Submissions");
  });

  it("FR-P1, FR-Q2: adds Messages for a candidate, and Find workers for the organisations, whose conversations are the header button, while release 2c is on", async () => {
    releasedMock.mockResolvedValue(true);
    unreadMock.mockResolvedValue(0);
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    navigation.pathname = "/en/messages";
    let html = renderToStaticMarkup((await shell()).headerActions);
    expect(mainLabels(html)).toEqual(["Dashboard", "Find jobs", "Saved", "Applications", "Submissions", "Contact requests", "Messages", "Passport"]);
    expect(html).toMatch(/<a [^>]*aria-current="page"[^>]*>(?:(?!<\/a>).)*>Messages<\/span><\/a>/);
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "member", suspended: false },
      { id: "o1", slug: "acme", displayName: "Acme Bau", type: "employer", role: "member", suspended: false },
    ]);
    const props = await shell();
    navigation.pathname = "/en/org/manila/messages/6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11";
    html = renderToStaticMarkup(props.headerActions);
    expect(mainLabels(html)).toEqual(["Dashboard", "Job orders", "Find employers", "Responses", "Find workers", "Workforce profile", "Analytics", "Team"]);
    expect(html).toContain('href="/en/org/manila/find-workers"');
    expect(html, "the header's messages button").toContain('href="/en/org/manila/messages"');
    navigation.pathname = "/en/org/acme/messages";
    expect(mainLabels(renderToStaticMarkup(props.headerActions))).toEqual(["Dashboard", "Vacancies", "Applicants", "Requirements", "Find workers", "Analytics", "Team"]);
    releasedMock.mockImplementation(async (key: string) => key !== "release_messaging");
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    expect(mainLabels(renderToStaticMarkup((await shell()).headerActions))).not.toContain("Messages");
  });

  it("FR-P4 AC1: shows the unread messages of the inbox the Messages link opens, 99+ past 99 with the exact count in its name", async () => {
    releasedMock.mockResolvedValue(true);
    unreadMock.mockResolvedValue(0);
    unreadMessagesMock.mockResolvedValue([
      { conversationId: "c1", organizationId: "o1", unread: 3 },
      { conversationId: "c2", organizationId: "o3", unread: 120 },
      { conversationId: "c3", organizationId: null, unread: 2 },
    ]);
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "member", suspended: false },
      { id: "o1", slug: "acme", displayName: "Acme Bau", type: "employer", role: "member", suspended: false },
    ]);
    const props = await shell();
    navigation.pathname = "/en/org/acme/jobs";
    let html = renderToStaticMarkup(props.headerActions);
    expect(html).toMatch(/<a aria-label="Messages, 3 unread"[^>]*href="\/en\/org\/acme\/messages"[^>]*>.*?<span aria-hidden="true"[^>]*>3<\/span><\/a>/);
    navigation.pathname = "/en/org/manila/jobs";
    html = renderToStaticMarkup(props.headerActions);
    expect(html).toMatch(/<a aria-label="Messages, 120 unread"[^>]*href="\/en\/org\/manila\/messages"[^>]*>.*?>99\+<\/span><\/a>/);

    unreadMessagesMock.mockResolvedValue([{ conversationId: "c3", organizationId: null, unread: 0 }]);
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    html = renderToStaticMarkup((await shell()).headerActions);
    expect(html).toMatch(/<a aria-label="Messages" [^>]*href="\/en\/messages"[^>]*><svg(?:(?!<\/a>).)*<\/svg><\/a>/);

    releasedMock.mockImplementation(async (key: string) => key !== "release_messaging");
    unreadMessagesMock.mockClear();
    html = renderToStaticMarkup((await shell()).headerActions);
    expect(html).not.toContain('aria-label="Messages');
    expect(unreadMessagesMock).not.toHaveBeenCalled();
  });

  it("FR-P4: leaves the message badge out, and keeps the header, when the unread messages cannot be read", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    releasedMock.mockResolvedValue(true);
    unreadMock.mockResolvedValue(0);
    unreadMessagesMock.mockRejectedValue(new Error("The unread messages could not be counted"));
    userMock.mockResolvedValue({ ...user, accountKind: "worker" });
    const props = await shell();
    expect(props.headerActions?.props.unreadMessages).toBeNull();
    const html = renderToStaticMarkup(props.headerActions);
    expect(html).toContain("Log out");
    expect(html).toContain('aria-label="Notifications"');
    expect(html).not.toContain('aria-label="Messages');
    expect(logged).toHaveBeenCalledOnce();
    logged.mockRestore();
  });

  it("FR-J1: gives a member of a recruitment or staffing company no organisation links while release 2a is off", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: "company", intendedOrganizationType: "recruitment_company" });
    organizationsMock.mockResolvedValue([
      { id: "o3", slug: "manila", displayName: "Manila Skills", type: "recruitment_company", role: "owner", suspended: false },
      { id: "o4", slug: "staff", displayName: "Staff Co", type: "staffing_company", role: "admin", suspended: false },
    ]);
    const props = await shell();
    expect(props.headerActions?.props.organizations).toEqual([]);
    navigation.pathname = "/en/org/manila";
    const html = renderToStaticMarkup(props.headerActions);
    expect(mainLabels(html)).toEqual([]);
    expect(html).not.toContain("Manila Skills");
  });

  it("keeps the header with the account menu and Log out when the organisations cannot be read", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    userMock.mockResolvedValue({ ...user, accountKind: "company" });
    organizationsMock.mockRejectedValue(new Error("The organizations could not be loaded"));
    const props = await shell();
    expect(props.homeHref).toBe("/en/dashboard/employer");
    expect(props.headerActions?.props.organizations).toEqual([]);
    const html = renderToStaticMarkup(props.headerActions);
    expect(html).toContain("Account");
    expect(html).toContain("Log out");
    expect(mainLabels(html)).toEqual([]);
    expect(logged).toHaveBeenCalledOnce();
    logged.mockRestore();
  });

  it("gives a suspended account the way out and nothing else, and the public home as home", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: "worker", suspended: true });
    const props = await shell();
    expect(props.homeHref).toBe("/en");
    expect(props.headerActions?.props.accountKind).toBeNull();
    expect(organizationsMock).not.toHaveBeenCalled();
  });

  it("does the same for an account whose kind is not committed yet", async () => {
    userMock.mockResolvedValue({ ...user, accountKind: null });
    const props = await shell();
    expect(props.homeHref).toBe("/en");
    expect(props.headerActions?.props.accountKind).toBeNull();
  });

  it("gives candidates and employers the same small line of four legal links and none about billing (FR-G6 AC5)", async () => {
    for (const accountKind of ["worker", "company"] as const) {
      userMock.mockResolvedValue({ ...user, accountKind });
      organizationsMock.mockResolvedValue([]);
      const html = renderToStaticMarkup((await shell()).footerLinks);
      expect(html.match(/<a /g)).toHaveLength(4);
      expect(html).not.toContain("billing");
      expect(html).not.toContain("pricing");
    }
  });

  it("has no header actions for a visitor, and the legal links in the footer for everybody", async () => {
    userMock.mockResolvedValue(null);
    const props = await shell();
    expect(props.headerActions).toBeNull();
    expect(renderToStaticMarkup(props.footerLinks)).toContain('href="/en/imprint"');
  });
});

describe("the layout of onboarding", () => {
  it("has the logo, Log out, the main column and the legal links, and no navigation, account menu or identity", async () => {
    userMock.mockReset();
    const html = renderToStaticMarkup(
      await OnboardingLayout({ children: <p>Step</p>, params: Promise.resolve({ lang: "en" }) }),
    );
    const home = /<a [^>]*href="\/en"[^>]*>(.*?)<\/a>/.exec(html)?.[1] ?? "";
    expect(home).toContain('<span class="sr-only">Chara Pinnacle</span>');
    expect(home).toMatch(/<span aria-hidden="true"[^>]*>CHARA<\/span>/);
    expect(home).toMatch(/<span aria-hidden="true"[^>]*>Pinnacle<\/span>/);
    expect(html).toContain("Log out");
    expect(html).toContain(`© ${new Date().getFullYear()} Chara Pinnacle`);
    expect(html).toMatch(/<main id="main-content"[^>]*><div class="[^"]*max-w-6xl[^"]*">(<!--\$\??-->(<!--\/\$-->)?)?<div><p>Step<\/p><\/div><\/div><\/main>/);
    expect(html).toContain('href="/en/imprint"');
    expect(html).not.toContain('aria-label="Main"');
    expect(html).not.toContain("Account");
    expect(html).not.toContain("<aside");
    expect(userMock).not.toHaveBeenCalled();
  });
});

describe("the footer links", () => {
  const html = renderToStaticMarkup(<FooterLinks lang="en" links={appFooterLinks("en")} />);

  it("are one named list: Terms, Privacy, Imprint and the index of all legal documents", () => {
    expect(html).toContain('aria-label="Legal"');
    expect(html.match(/<a /g)).toHaveLength(4);
    expect(html).toContain('href="/en/legal/terms-of-service"');
    expect(html).toContain('href="/en/legal/privacy-policy"');
    expect(html).toContain('href="/en/imprint"');
    expect(html).toContain('href="/en/legal">All legal documents<');
  });
});
