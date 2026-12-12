import { randomUUID } from "node:crypto";
import type { APIRequestContext, Page } from "@playwright/test";
import { SHOW_PRICING } from "@/lib/public/navigation";
import { execute, literal, query } from "./support/db";
import { addCompanyUser, jobUrl, newCompany, seedJob } from "./support/jobs";
import { logIn } from "./support/login-page";
import { legalPaths } from "./support/public-pages";
import { SITE, readHead, robotsMeta } from "./support/seo";
import { expect, test } from "./support/test";

// The sitemap lists every public vacancy of the database, so these tests compare it with the table: they have a project
// of their own that follows the others (playwright.config.ts), and run one after the other.
test.describe.configure({ mode: "serial" });

const STATIC_PATHS = ["/en", "/en/jobs", ...(SHOW_PRICING ? ["/en/pricing"] : []), "/en/how-it-works", "/en/trust-safety", "/en/about", "/en/contact", "/en/imprint", "/en/employers"];

interface Entry {
  loc: string;
  lastmod: string | null;
}

async function readSitemap(page: Page, request: APIRequestContext): Promise<Entry[]> {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("xml");
  const parsed = await page.evaluate((text) => {
    const document = new DOMParser().parseFromString(text, "application/xml");
    return {
      valid: document.querySelector("parsererror") === null && document.documentElement.localName === "urlset",
      entries: [...document.querySelectorAll("url")].map((url) => ({
        loc: url.querySelector("loc")?.textContent ?? "",
        lastmod: url.querySelector("lastmod")?.textContent ?? null,
      })),
    };
  }, await response.text());
  expect(parsed.valid).toBe(true);
  return parsed.entries;
}

const vacancyEntries = (entries: Entry[]) => entries.filter((entry) => entry.loc.startsWith(`${SITE}/en/jobs/`));
// The job search pages (D93) follow the vacancies of the database, as the vacancy entries do.
const searchPageEntries = (entries: Entry[]) => entries.filter((entry) => entry.loc.startsWith(`${SITE}/en/browse/`));

function publicVacancies() {
  return query<{ id: string; day: string }>(
    `select id, to_char(updated_at at time zone 'UTC', 'YYYY-MM-DD') as day from public.jobs
     where status = 'open' and deleted_at is null and moderation_state = 'visible' order by id`,
  );
}

test.describe("robots.txt", () => {
  test("FR-H5 AC6: allows the site, disallows the private areas and names the sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const lines = (await response.text()).split("\n").map((line) => line.trim());

    expect(lines).toContain("User-Agent: *");
    expect(lines).toContain("Allow: /");
    for (const area of [
      "/en/dashboard",
      "/en/org",
      "/en/passport",
      "/en/applications",
      "/en/admin",
      "/en/onboarding",
      "/en/login",
      "/en/signup",
      "/en/verify-email",
      "/en/forgot-password",
      "/en/mfa",
      "/auth/",
      "/api/",
    ]) {
      expect(lines, area).toContain(`Disallow: ${area}`);
    }
    expect(lines).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });
});

test.describe("sitemap.xml", () => {
  test("FR-H5 AC3: lists the nine pages (For employers among them), the ten legal pages and the open visible vacancies, and no other vacancy", async ({ page, request }) => {
    const company = await newCompany();
    const listed = [
      seedJob(company, { title: "Sitemap listed one", status: "open" }),
      seedJob(company, { title: "Sitemap listed two", status: "open" }),
    ];
    const hidden = [
      seedJob(company, { title: "Sitemap draft", status: "draft" }),
      seedJob(company, { title: "Sitemap paused", status: "paused" }),
      seedJob(company, { title: "Sitemap closed", status: "closed" }),
      seedJob(company, { title: "Sitemap filled", status: "filled" }),
      seedJob(company, { title: "Sitemap moderated", status: "open", moderation: "hidden" }),
      seedJob(company, { title: "Sitemap suspended", status: "open", moderation: "org_suspended" }),
      seedJob(company, { title: "Sitemap deleted", status: "open" }),
    ];
    execute(`update public.jobs set deleted_at = now() where id = ${literal(hidden[6])}`);

    const entries = await readSitemap(page, request);
    const vacancies = vacancyEntries(entries);
    const searchPages = searchPageEntries(entries);
    expect(
      entries.filter((entry) => !vacancies.includes(entry) && !searchPages.includes(entry)).map((entry) => entry.loc).sort(),
    ).toEqual([...STATIC_PATHS, ...legalPaths()].map((path) => `${SITE}${path}`).sort());
    for (const entry of entries) expect(new URL(entry.loc).search, entry.loc).toBe("");

    const expected = publicVacancies();
    expect(vacancies.map((entry) => entry.loc).sort()).toEqual(expected.map(({ id }) => `${SITE}/en/jobs/${id}`).sort());
    for (const id of listed) expect(vacancies.map((entry) => entry.loc)).toContain(`${SITE}/en/jobs/${id}`);
    for (const id of hidden) expect(vacancies.map((entry) => entry.loc).join("\n")).not.toContain(id);
    for (const { id, day } of expected) {
      expect(vacancies.find((entry) => entry.loc.endsWith(id))?.lastmod, id).toBe(day);
    }
    expect(entries.filter((entry) => !vacancies.includes(entry)).every((entry) => entry.lastmod === null)).toBe(true);
  });

  test("D93: a place with an open vacancy has a page, the sitemap lists it from three vacancies, and with fewer it is marked noindex", async ({
    page,
    request,
  }) => {
    const company = await newCompany();
    const token = randomUUID().slice(0, 8);
    const [first] = ["Search page one", "Search page two", "Search page three"].map((title) =>
      seedJob(company, { title, status: "open", country: "IS", city: `Listed ${token}` }),
    );
    seedJob(company, { title: "Search page alone", status: "open", country: "IS", city: `Thin ${token}` });
    seedJob(company, { title: "Search page draft", status: "draft", country: "IS", city: `Thin ${token}` });
    const listed = `/en/browse/jobs-in-listed-${token}-iceland`;
    const thin = `/en/browse/jobs-in-thin-${token}-iceland`;

    const entries = searchPageEntries(await readSitemap(page, request));
    const locs = entries.map((entry) => entry.loc);
    expect(locs).toContain(`${SITE}${listed}`);
    expect(locs).toContain(`${SITE}/en/browse/welders-and-flame-cutters-jobs-in-listed-${token}-iceland`);
    expect(locs).not.toContain(`${SITE}${thin}`);
    expect(new Set(locs).size).toBe(locs.length);
    expect(entries.every((entry) => entry.lastmod === null)).toBe(true);

    const response = await page.goto(listed);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toBeUndefined();
    await expect(robotsMeta(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Jobs in Listed ${token}, Iceland`);
    const head = await readHead(page);
    expect(head.title).toBe(`Jobs in Listed ${token}, Iceland — Chara Pinnacle`);
    expect(head.description?.length ?? 0).toBeGreaterThan(0);
    expect(head.description?.length ?? 0).toBeLessThanOrEqual(160);
    expect(head.canonical).toBe(`${SITE}${listed}`);
    expect(head.ogTitle).toBe(head.title);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
    for (const title of ["Search page one", "Search page two", "Search page three"]) {
      await expect(page.getByRole("link", { name: title, exact: true })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: "Search page alone", exact: true })).toHaveCount(0);
    await expect(
      page.getByRole("navigation", { name: "Related searches" }).getByRole("link", { name: "Jobs in Iceland", exact: true }),
    ).toHaveAttribute("href", "/en/browse/jobs-in-iceland");

    expect((await page.goto(thin))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Jobs in Thin ${token}, Iceland`);
    await expect(robotsMeta(page)).toHaveAttribute("content", "noindex, follow");
    await expect(page.getByRole("link", { name: "Search page alone", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Search page draft", exact: true })).toHaveCount(0);

    expect((await page.goto(`/en/browse/jobs-in-nowhere-${token}-iceland`))?.status()).toBe(404);
    expect((await page.goto(`/en/browse/jobs-in-${token}`))?.status()).toBe(404);

    await page.goto(`/en/jobs/${first}`);
    const more = page.getByRole("navigation", { name: "More vacancies" });
    await expect(more.getByRole("link", { name: `Jobs in Listed ${token}, Iceland`, exact: true })).toHaveAttribute("href", listed);
    await expect(more.getByRole("link", { name: "Welders and flame cutters jobs in Iceland", exact: true })).toHaveAttribute(
      "href",
      "/en/browse/welders-and-flame-cutters-jobs-in-iceland",
    );
  });

  test("FR-H5 AC3: the answer may be kept by a shared cache for five minutes, so that a polling crawler is not a query each time", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.headers()["cache-control"]).toBe("public, s-maxage=300, stale-while-revalidate=300");
  });

  test("FR-H5 AC4: a vacancy enters the sitemap when it is published and leaves it when it is paused or hidden, with no rebuild", async ({
    page,
    request,
  }) => {
    const company = await newCompany();
    const admin = await addCompanyUser(company, "admin");
    const id = seedJob(company, { title: "Sitemap follows the data", status: "draft" });
    const url = `${SITE}/en/jobs/${id}`;
    const isListed = async () => (await readSitemap(page, request)).some((entry) => entry.loc === url);

    expect(await isListed()).toBe(false);

    await logIn(page, admin, jobUrl(company.slug, id));
    await page.getByRole("button", { name: "Publish", exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: "Open" })).toBeVisible();
    expect(await isListed()).toBe(true);

    await page.getByRole("button", { name: "Pause", exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: "Paused - not public" })).toBeVisible();
    expect(await isListed()).toBe(false);

    await page.getByRole("button", { name: "Reopen", exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: /^Open/ })).toBeVisible();
    expect(await isListed()).toBe(true);

    execute(`update public.jobs set moderation_state = 'hidden' where id = ${literal(id)}`);
    expect(await isListed()).toBe(false);
    execute(`update public.jobs set moderation_state = 'visible' where id = ${literal(id)}`);
    expect(await isListed()).toBe(true);
  });
});
