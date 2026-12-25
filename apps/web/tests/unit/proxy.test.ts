import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const { config, proxy } = await import("../../proxy");

const origin = "http://localhost:3100";

function matches(url: string) {
  return unstable_doesMiddlewareMatch({ config, url });
}

describe("proxy matcher", () => {
  it.each(["/en", "/en/jobs", "/jobs", "/auth/callback", "/en/apply.json"])(
    "runs for %s",
    (url) => {
      expect(matches(url)).toBe(true);
    },
  );

  it.each([
    "/_next/static/chunk.js",
    "/_next/image",
    "/favicon.ico",
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
    "/api/health",
    "/api/cities?country=DE&q=Be",
    "/logo.svg",
  ])("skips %s", (url) => {
    expect(matches(url)).toBe(false);
  });
});

describe("proxy", () => {
  it("redirects a path without a locale and keeps the query string", async () => {
    const response = await proxy(new NextRequest(`${origin}/jobs?q=nurse`));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(`${origin}/en/jobs?q=nurse`);
  });

  it("redirects the root to the locale root", async () => {
    const response = await proxy(new NextRequest(`${origin}/`));
    expect(response.headers.get("location")).toBe(`${origin}/en`);
  });

  it("opens an address without a language in the language of the visitor's country, else English, never cached", async () => {
    const open = (country: string | null, path = "/") =>
      proxy(new NextRequest(`${origin}${path}`, { headers: country ? { "x-vercel-ip-country": country } : {} }));
    expect((await open("LT")).headers.get("location")).toBe(`${origin}/lt`);
    expect((await open("PL", "/jobs?q=nurse")).headers.get("location")).toBe(`${origin}/pl/jobs?q=nurse`);
    expect((await open("CZ")).headers.get("location")).toBe(`${origin}/cs`);
    expect((await open("AT")).headers.get("location")).toBe(`${origin}/de`);
    expect((await open("AE")).headers.get("location")).toBe(`${origin}/ar`);
    expect((await open("PK")).headers.get("location")).toBe(`${origin}/en`);
    expect((await open(null)).headers.get("location")).toBe(`${origin}/en`);
    expect((await open("LT")).headers.get("cache-control")).toBe("private, no-store");
  });

  it("prefers the language the visitor chose to the one of the country", async () => {
    const response = await proxy(
      new NextRequest(`${origin}/`, { headers: { "x-vercel-ip-country": "LT", cookie: "chara_lang=en" } }),
    );
    expect(response.headers.get("location")).toBe(`${origin}/en`);
    const unknown = await proxy(new NextRequest(`${origin}/`, { headers: { "x-vercel-ip-country": "LT", cookie: "chara_lang=xx" } }));
    expect(unknown.headers.get("location")).toBe(`${origin}/lt`);
  });

  it("leaves an address that names a language in it, whatever the country", async () => {
    const response = await proxy(new NextRequest(`${origin}/en/jobs`, { headers: { "x-vercel-ip-country": "LT" } }));
    expect(response.headers.get("location")).toBeNull();
  });

  it("keeps a switch of language as the choice, and nothing else", async () => {
    const visit = (path: string, headers: Record<string, string>) => proxy(new NextRequest(`${origin}${path}`, { headers }));
    const kept = (response: Response) => /chara_lang=(\w+)/.exec(response.headers.get("set-cookie") ?? "")?.[1] ?? null;
    const switched = await visit("/en/jobs", { referer: `${origin}/lt/jobs` });
    expect(kept(switched)).toBe("en");
    expect(switched.headers.get("set-cookie")).toMatch(/Max-Age=31536000.*HttpOnly|HttpOnly.*Max-Age=31536000/i);
    expect(kept(await visit("/ar", { referer: `${origin}/en/pricing?x=1` }))).toBe("ar");
    expect(kept(await visit("/en/jobs", { referer: `${origin}/en` }))).toBeNull();
    expect(kept(await visit("/en/jobs", {}))).toBeNull();
    expect(kept(await visit("/en/jobs", { referer: "https://evil.example/lt/jobs" }))).toBeNull();
    expect(kept(await visit("/en/jobs", { referer: `${origin}/lt/jobs`, "sec-fetch-dest": "document" }))).toBe("en");
    expect(kept(await visit("/en/jobs", { referer: `${origin}/lt/jobs`, "sec-fetch-dest": "empty" }))).toBeNull();
    expect(kept(await visit("/en/jobs", { referer: `${origin}/lt/jobs`, "sec-fetch-dest": "document", "sec-purpose": "prefetch" }))).toBeNull();
    expect(kept(await visit("/en/jobs", { referer: `${origin}/lt/jobs`, cookie: "chara_lang=en" }))).toBeNull();
  });

  it("FR-H5 AC7: marks the language redirect of a private path noindex, and that of a public path not", async () => {
    for (const path of ["/dashboard", "/login", "/org/acme/jobs"]) {
      const response = await proxy(new NextRequest(`${origin}${path}`));
      expect(response.status, path).toBe(307);
      expect(response.headers.get("x-robots-tag"), path).toBe("noindex, nofollow");
    }
    for (const path of ["/", "/jobs", "/pricing"]) {
      const response = await proxy(new NextRequest(`${origin}${path}`));
      expect(response.status, path).toBe(307);
      expect(response.headers.get("x-robots-tag"), path).toBeNull();
    }
  });

  it("sets a nonce CSP on the response and passes the same one to the page", async () => {
    const response = await proxy(new NextRequest(`${origin}/en`));
    const csp = response.headers.get("content-security-policy") ?? "";
    const nonce = /'nonce-([^']+)'/.exec(csp)?.[1];
    expect(nonce).toBeTruthy();
    expect(response.headers.get("x-middleware-request-x-nonce")).toBe(nonce);
    expect(
      response.headers.get("x-middleware-request-content-security-policy"),
    ).toBe(csp);
    expect(csp).toContain("'strict-dynamic'");
    expect(csp).not.toContain("'unsafe-inline'");
  });

  it("FR-H5 AC7: marks the answer for a private page noindex and leaves the public pages alone", async () => {
    for (const path of ["/en/dashboard/worker", "/en/org/acme/jobs", "/en/login", "/en/mfa", "/auth/callback"]) {
      const response = await proxy(new NextRequest(`${origin}${path}`));
      expect(response.headers.get("x-robots-tag"), path).toBe("noindex, nofollow");
    }
    for (const path of ["/en", "/en/jobs", "/en/jobs/6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11", "/en/pricing", "/en/legal/privacy-policy"]) {
      const response = await proxy(new NextRequest(`${origin}${path}`));
      expect(response.headers.get("x-robots-tag"), path).toBeNull();
    }
  });

  it("marks the public pages noindex too while search indexing is off", async () => {
    vi.stubEnv("SEARCH_INDEXING", "false");
    try {
      for (const path of ["/en", "/en/jobs", "/en/pricing"]) {
        const response = await proxy(new NextRequest(`${origin}${path}`));
        expect(response.headers.get("x-robots-tag"), path).toBe("noindex, nofollow");
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("uses a different nonce and request id on every request", async () => {
    const [a, b] = await Promise.all([
      proxy(new NextRequest(`${origin}/en`)),
      proxy(new NextRequest(`${origin}/en`)),
    ]);
    expect(a.headers.get("x-middleware-request-x-nonce")).not.toBe(
      b.headers.get("x-middleware-request-x-nonce"),
    );
    expect(a.headers.get("x-request-id")).not.toBe(
      b.headers.get("x-request-id"),
    );
  });

  it("passes the requested path and query on for the consent gate", async () => {
    const response = await proxy(
      new NextRequest(`${origin}/en/onboarding?step=1`),
    );
    expect(response.headers.get("x-middleware-request-x-pathname")).toBe(
      "/en/onboarding?step=1",
    );
  });

  it("does not trust a path header sent by the client", async () => {
    const response = await proxy(
      new NextRequest(`${origin}/en/onboarding`, {
        headers: { "x-pathname": "//evil.example" },
      }),
    );
    expect(response.headers.get("x-middleware-request-x-pathname")).toBe(
      "/en/onboarding",
    );
  });

  it("does not trust a nonce or CSP sent by the client", async () => {
    const response = await proxy(
      new NextRequest(`${origin}/en`, {
        headers: {
          "x-nonce": "forged",
          "content-security-policy": "default-src *",
        },
      }),
    );
    expect(response.headers.get("x-middleware-request-x-nonce")).not.toBe(
      "forged",
    );
    expect(response.headers.get("content-security-policy")).not.toContain("*");
  });

  it("serves auth routes without a locale redirect and with the CSP", async () => {
    const response = await proxy(new NextRequest(`${origin}/auth/callback`));
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("content-security-policy")).toContain("nonce-");
  });

  it("removes the welcome cookie from the browser on the first request after the welcome screen, not from that request", async () => {
    const response = await proxy(
      new NextRequest(`${origin}/en/org/acme/jobs/new`, {
        headers: { cookie: "chara_welcome=6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11" },
      }),
    );
    expect(response.headers.getSetCookie()).toContain("chara_welcome=; Path=/; Max-Age=0");
    expect(response.headers.get("x-middleware-set-cookie") ?? "").not.toContain("chara_welcome");
    const without = await proxy(new NextRequest(`${origin}/en/org/acme/jobs/new`));
    expect(without.headers.getSetCookie().filter((cookie) => cookie.startsWith("chara_welcome="))).toEqual([]);
  });
});
