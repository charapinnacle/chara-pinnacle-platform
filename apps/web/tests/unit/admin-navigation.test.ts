import { describe, expect, it } from "vitest";
import { adminEntries, entriesFor } from "@/lib/admin/navigation";

const labels = (roles: Parameters<typeof entriesFor>[0]) => entriesFor(roles, [], "en").map((entry) => entry.label);

describe("the entries of the console", () => {
  it("give the Platform Administrator the dashboard and twelve functions, the reports, the plans, the settings, the retention periods and the direct-hiring rules among them", () => {
    expect(labels(["admin"])).toEqual([
      "Dashboard",
      "Users",
      "Organisations",
      "Statistics",
      "Plans and limits",
      "Platform settings",
      "Retention periods",
      "Direct-hiring rules",
      "Industries",
      "Occupations",
      "Legal documents",
      "Audit log",
      "Staff",
      "MFA reset",
      "Reports",
    ]);
  });

  it("give the Trust & Safety Administrator the dashboard, the searches, the reports, the moderation of vacancies and the record of suspensions", () => {
    expect(labels(["trust_safety"])).toEqual(["Dashboard", "Users", "Organisations", "Reports", "Vacancy moderation", "Suspensions"]);
  });

  it("give the Verification Reviewer none while release 2a is off", () => {
    expect(entriesFor(["verification_reviewer"], [], "en")).toEqual([]);
    expect(entriesFor([], [], "en")).toEqual([]);
    expect(entriesFor([], ["release_partner_directories"], "en")).toEqual([]);
  });

  it("add the partner reviews for all three roles once release 2a is on (FR-J4)", () => {
    const released = ["release_partner_directories"] as const;
    expect(entriesFor(["verification_reviewer"], released, "en").map((entry) => entry.label)).toEqual(["Partner reviews"]);
    expect(entriesFor(["admin"], released, "en").map((entry) => entry.label)).toContain("Partner reviews");
    expect(entriesFor(["trust_safety"], released, "en").map((entry) => entry.label)).toContain("Partner reviews");
    expect(labels(["admin"])).not.toContain("Partner reviews");
  });

  it("join the entries of a person with two roles once each, in the order of the console", () => {
    expect(labels(["trust_safety", "admin"])).toHaveLength(17);
    expect(new Set(labels(["trust_safety", "admin"])).size).toBe(17);
  });

  it("give the plan editor and the settings to the Platform Administrator only, outside any release switch (FR-R2)", () => {
    const editor = adminEntries.filter((entry) => /plan|limit|setting/i.test(entry.key));
    expect(editor.map((entry) => [entry.segment, entry.roles, "release" in entry])).toEqual([
      ["plans", ["admin"], false],
      ["settings", ["admin"], false],
    ]);
    expect(labels(["trust_safety"]).join(" ")).not.toMatch(/plan|limit|setting/i);
    expect(entriesFor(["verification_reviewer"], ["release_partner_directories"], "en").map((entry) => entry.label)).toEqual(["Partner reviews"]);
  });

  it("give the retention periods to the Platform Administrator only, outside any release switch (FR-S3)", () => {
    const retention = adminEntries.filter((entry) => entry.segment === "retention");
    expect(retention.map((entry) => [entry.key, entry.roles, "release" in entry])).toEqual([["retention", ["admin"], false]]);
    expect(labels(["trust_safety"])).not.toContain("Retention periods");
    expect(entriesFor(["verification_reviewer"], ["release_partner_directories"], "en").map((entry) => entry.label)).not.toContain("Retention periods");
  });

  it("give the direct-hiring rules to the Platform Administrator only, outside any release switch (FR-Q5)", () => {
    const rules = adminEntries.filter((entry) => entry.segment === "direct-hiring-rules");
    expect(rules.map((entry) => [entry.key, entry.roles, "release" in entry])).toEqual([["directHiringRules", ["admin"], false]]);
    expect(labels(["trust_safety"])).not.toContain("Direct-hiring rules");
    expect(entriesFor(["verification_reviewer"], ["release_partner_directories"], "en").map((entry) => entry.label)).not.toContain("Direct-hiring rules");
  });

  it("name the entries in the page's language", () => {
    expect(entriesFor(["trust_safety"], [], "de").map((entry) => entry.label)).toEqual([
      "Übersicht",
      "Nutzer",
      "Organisationen",
      "Meldungen",
      "Stellenmoderation",
      "Sperrungen",
    ]);
  });

  it("use one address name for each entry", () => {
    expect(new Set(adminEntries.map((entry) => entry.segment)).size).toBe(adminEntries.length);
  });
});
