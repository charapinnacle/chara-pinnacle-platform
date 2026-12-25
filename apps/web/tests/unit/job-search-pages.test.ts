import type { Metadata } from "next";
import { describe, expect, it } from "vitest";
import {
  countriesOfSlug,
  jobSearchPageHeading,
  jobSearchPagePath,
  jobSearchPages,
  jobSearchPageSlug,
  LISTED_MIN_JOBS,
  slugWords,
} from "@/lib/jobs/search-pages";
import { jobSearchPageMetadata } from "@/lib/seo/metadata";
import { sitemapEntries, vacancyCapacity } from "@/lib/seo/sitemap";

const countries = [
  { code: "AE", name: "United Arab Emirates" },
  { code: "DE", name: "Germany" },
  { code: "GN", name: "Guinea" },
  { code: "PG", name: "Papua New Guinea" },
];
const occupations = [
  { code: "2221", label: "Nursing professionals", synonyms: ["nurse", "registered nurse"] },
  { code: "9112", label: "Cleaners and helpers in offices, hotels and other establishments", synonyms: [] },
];

describe("the address of a job search page (D93)", () => {
  it("writes a name in lower-case Latin letters and digits without accents, joined by hyphens", () => {
    expect(slugWords("United Arab Emirates")).toBe("united-arab-emirates");
    expect(slugWords("  São Paulo / Centro ")).toBe("sao-paulo-centro");
    expect(slugWords("Reykjavík")).toBe("reykjavik");
    expect(slugWords("Al-Ain")).toBe(slugWords("al ain"));
    expect(slugWords("دبي")).toBe("");
  });

  it("names the occupation, then the city, then the country", () => {
    expect(jobSearchPageSlug({ country: "Germany" })).toBe("jobs-in-germany");
    expect(jobSearchPageSlug({ city: "Dubai", country: "United Arab Emirates" })).toBe("jobs-in-dubai-united-arab-emirates");
    expect(jobSearchPageSlug({ occupation: "Nursing professionals", country: "Germany" })).toBe("nursing-professionals-jobs-in-germany");
    expect(jobSearchPageSlug({ occupation: "Nursing professionals", city: "Dubai", country: "United Arab Emirates" })).toBe(
      "nursing-professionals-jobs-in-dubai-united-arab-emirates",
    );
    expect(jobSearchPagePath("en", "jobs-in-germany")).toBe("/en/browse/jobs-in-germany");
  });

  it("has no address for a name without a Latin letter or digit", () => {
    expect(jobSearchPageSlug({ city: "دبي", country: "United Arab Emirates" })).toBeNull();
    expect(jobSearchPageSlug({ occupation: "护士", country: "Germany" })).toBeNull();
  });

  it("finds the countries whose name ends an address, the longest name first", () => {
    expect(countriesOfSlug("jobs-in-port-moresby-papua-new-guinea", countries).map(({ code }) => code)).toEqual(["PG", "GN"]);
    expect(countriesOfSlug("nursing-professionals-jobs-in-germany", countries).map(({ code }) => code)).toEqual(["DE"]);
    expect(countriesOfSlug("jobs-in-atlantis", countries)).toEqual([]);
    expect(countriesOfSlug("germany", countries)).toEqual([]);
  });
});

describe("the heading of a job search page (D93)", () => {
  const [ae, de] = countries;

  it("names a country as it reads in a sentence, and a city with its country", () => {
    expect(jobSearchPageHeading({ country: de }, "en")).toBe("Jobs in Germany");
    expect(jobSearchPageHeading({ country: ae }, "en")).toBe("Jobs in the United Arab Emirates");
    expect(jobSearchPageHeading({ city: "Dubai", country: ae }, "en")).toBe("Jobs in Dubai, United Arab Emirates");
    expect(jobSearchPageHeading({ occupation: "Nursing professionals", city: "Dubai", country: ae }, "en")).toBe(
      "Nursing professionals jobs in Dubai, United Arab Emirates",
    );
  });

  it("names the place as a label, never inside a sentence, in a language whose nouns change with the case", () => {
    const vokietija = { code: "DE", name: "Vokietija" };
    expect(jobSearchPageHeading({ country: vokietija }, "lt")).toBe("Darbo skelbimai: Vokietija");
    expect(jobSearchPageHeading({ city: "Berlynas", country: vokietija }, "lt")).toBe("Darbo skelbimai: Berlynas, Vokietija");
    expect(jobSearchPageHeading({ occupation: "Nursing professionals", country: { code: "DE", name: "Niemcy" } }, "pl")).toBe(
      "Oferty pracy: Nursing professionals – Niemcy",
    );
  });
});

describe("the pages of the entries of the database (D93)", () => {
  const entries = [
    { occupation: null, country: "AE", city: null, jobs: 5 },
    { occupation: "2221", country: "AE", city: "Dubai", jobs: 3 },
    { occupation: null, country: "AE", city: "دبي", jobs: 2 },
    { occupation: "0000", country: "AE", city: null, jobs: 2 },
    { occupation: null, country: "ZZ", city: null, jobs: 9 },
  ];
  const pages = jobSearchPages(entries, countries, occupations, "en");

  it("keeps the order and leaves out an unknown country, an unknown occupation and a place without an address", () => {
    expect(pages.map(({ slug }) => slug)).toEqual(["jobs-in-united-arab-emirates", "nursing-professionals-jobs-in-dubai-united-arab-emirates"]);
  });

  it("gives a page its heading, the names and the search words of its occupation", () => {
    expect(pages[1]).toEqual({
      occupation: "2221",
      country: "AE",
      city: "Dubai",
      jobs: 3,
      slug: "nursing-professionals-jobs-in-dubai-united-arab-emirates",
      heading: "Nursing professionals jobs in Dubai, United Arab Emirates",
      countryName: "United Arab Emirates",
      occupationLabel: "Nursing professionals",
      searchWords: ["nurse", "registered nurse"],
    });
    expect(pages[0]).toMatchObject({ heading: "Jobs in the United Arab Emirates", occupationLabel: null, searchWords: [] });
  });

  it("keeps the English address and names the country of the heading in the page's language", () => {
    const [country, nursing] = jobSearchPages(entries, countries, occupations, "de", new Map([["AE", "Vereinigte Arabische Emirate"]]));
    expect(country).toMatchObject({ slug: "jobs-in-united-arab-emirates", heading: "Stellenangebote: Vereinigte Arabische Emirate" });
    expect(nursing).toMatchObject({
      slug: "nursing-professionals-jobs-in-dubai-united-arab-emirates",
      heading: "Stellenangebote: Nursing professionals – Dubai, Vereinigte Arabische Emirate",
      countryName: "United Arab Emirates",
    });
  });
});

describe("the metadata of a job search page (D93)", () => {
  const SITE = "http://localhost:3100";
  const titleOf = (metadata: Metadata) => (metadata.title as { absolute: string }).absolute;
  const page = { slug: "jobs-in-dubai-united-arab-emirates", heading: "Jobs in Dubai, United Arab Emirates", jobs: LISTED_MIN_JOBS };

  it("has the heading and the product name as its title, a description, its own canonical address and the Open Graph fields", () => {
    const metadata = jobSearchPageMetadata("en", page);
    expect(titleOf(metadata)).toBe("Jobs in Dubai, United Arab Emirates — Chara Pinnacle");
    expect(metadata.description).toBe(
      "Jobs in Dubai, United Arab Emirates: the open vacancies from employers on Chara Pinnacle, newest first, with the employer, the place and the salary.",
    );
    expect(String(metadata.alternates?.canonical)).toBe(`${SITE}/en/browse/jobs-in-dubai-united-arab-emirates`);
    expect(metadata.openGraph).toMatchObject({ title: titleOf(metadata), description: metadata.description, siteName: "Chara Pinnacle" });
    expect(metadata.robots).toBeUndefined();
  });

  it("keeps a long title and description within 60 and 160 characters", () => {
    const long = jobSearchPageMetadata("en", {
      ...page,
      heading: "Cleaners and helpers in offices, hotels and other establishments jobs in Dubai, United Arab Emirates",
    });
    expect(titleOf(long).length).toBeLessThanOrEqual(60);
    expect(titleOf(long)).not.toContain("Chara");
    expect(long.description?.length).toBeLessThanOrEqual(160);
  });

  it("asks search engines not to index a page with fewer vacancies than the threshold, and still to follow its links", () => {
    expect(jobSearchPageMetadata("en", { ...page, jobs: LISTED_MIN_JOBS - 1 }).robots).toEqual({ index: false, follow: true });
  });
});

describe("the job search pages in the sitemap (D93)", () => {
  const SITE = "https://chara.example";
  const vacancies = [{ id: "6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11", updatedAt: "2026-10-06T23:59:59.123456+00:00" }];

  it("lists them after the vacancies and before the partner profiles, without a date", () => {
    const entries = sitemapEntries({
      siteUrl: SITE,
      languages: ["en"],
      legalSlugs: [],
      vacancies,
      searchPageSlugs: ["jobs-in-germany", "jobs-in-hamburg-germany"],
      partners: [{ slug: "acme", updatedAt: "2026-10-06T10:00:00Z" }],
    });
    expect(entries.slice(9).map((entry) => new URL(entry.url).pathname)).toEqual([
      `/en/jobs/${vacancies[0].id}`,
      "/en/browse/jobs-in-germany",
      "/en/browse/jobs-in-hamburg-germany",
      "/en/partners/acme",
    ]);
    expect(entries.slice(10, 12).every((entry) => entry.lastModified === undefined)).toBe(true);
  });

  it("keeps them within the file with the profiles and the company pages", () => {
    const room = vacancyCapacity(0);
    const full = sitemapEntries({
      siteUrl: SITE,
      languages: ["en"],
      legalSlugs: [],
      vacancies: [],
      searchPageSlugs: Array.from({ length: room - 1 }, (_, index) => `jobs-in-${index}`),
      partners: [
        { slug: "p-1", updatedAt: "2026-10-06T10:00:00Z" },
        { slug: "p-2", updatedAt: "2026-10-06T10:00:00Z" },
      ],
      companies: [{ slug: "c-1", updatedAt: "2026-10-06T10:00:00Z" }],
    });
    expect(full).toHaveLength(50_000);
    expect(new URL(full.at(-1)?.url ?? "").pathname).toBe("/en/partners/p-1");
  });
});
