import { describe, expect, it } from "vitest";
import { formatRequiredExperience, formatSalary, isJobStatus, jobStatusText, publicWebsite } from "@/lib/jobs/presentation";

const none = { salaryMin: null, salaryMax: null, salaryCurrency: null, salaryPeriod: null };

describe("formatSalary", () => {
  it("shows a range with its currency and pay period", () => {
    expect(formatSalary({ salaryMin: 2800, salaryMax: 3400, salaryCurrency: "EUR", salaryPeriod: "month" }, "en")).toBe(
      "EUR 2,800 to 3,400, per month",
    );
  });

  it("shows equal amounts once, and one amount with from or up to", () => {
    expect(formatSalary({ salaryMin: 3000, salaryMax: 3000, salaryCurrency: "EUR", salaryPeriod: "year" }, "en")).toBe("EUR 3,000, per year");
    expect(formatSalary({ salaryMin: 12.5, salaryMax: null, salaryCurrency: "USD", salaryPeriod: "hour" }, "en")).toBe("From USD 12.5, per hour");
    expect(formatSalary({ salaryMin: null, salaryMax: 0, salaryCurrency: "USD", salaryPeriod: "hour" }, "en")).toBe("Up to USD 0, per hour");
  });

  it("writes the amounts and the pay period in the page's language", () => {
    expect(formatSalary({ salaryMin: 2800, salaryMax: 3400, salaryCurrency: "EUR", salaryPeriod: "month" }, "de")).toBe(
      "EUR 2.800 bis 3.400, pro Monat",
    );
    expect(formatSalary({ salaryMin: 12.5, salaryMax: null, salaryCurrency: "USD", salaryPeriod: "hour" }, "lt")).toBe(
      "Nuo USD 12,5, per valandą",
    );
  });

  it("shows nothing without an amount, or without a currency or period", () => {
    expect(formatSalary(none, "en")).toBeNull();
    expect(formatSalary({ ...none, salaryMin: 100 }, "en")).toBeNull();
    expect(formatSalary({ ...none, salaryMin: 100, salaryCurrency: "EUR" }, "en")).toBeNull();
  });
});

describe("formatRequiredExperience", () => {
  it("states the years a vacancy needs, one year in the singular, and none as no experience", () => {
    expect(formatRequiredExperience(3, "en")).toBe("At least 3 years of experience");
    expect(formatRequiredExperience(1, "en")).toBe("At least 1 year of experience");
    expect(formatRequiredExperience(0, "en")).toBe("No experience required");
    expect(formatRequiredExperience(5, "pl")).toBe("Co najmniej 5 lat doświadczenia");
    expect(formatRequiredExperience(2, "cs")).toBe("Praxe alespoň 2 roky");
  });

  it("shows nothing for a vacancy that states no requirement", () => {
    expect(formatRequiredExperience(null, "en")).toBeNull();
  });
});

describe("jobStatusText", () => {
  it("says a draft is not public", () => {
    expect(jobStatusText("draft", "visible", "en")).toBe("Draft - not public");
  });

  it.each([
    ["open", "Open"],
    ["paused", "Paused - not public"],
    ["closed", "Closed - not public"],
    ["filled", "Filled - not public"],
  ] as const)("describes a visible %s vacancy", (status, text) => {
    expect(jobStatusText(status, "visible", "en")).toBe(text);
  });

  it("says hidden by moderation for a vacancy a moderator hid, whatever its status", () => {
    for (const status of ["draft", "open", "paused", "closed", "filled"] as const) {
      expect(jobStatusText(status, "hidden", "en"), status).toBe("Hidden by moderation");
    }
  });

  it("says hidden, not public, for a vacancy hidden with the suspension of its organisation", () => {
    expect(jobStatusText("open", "org_suspended", "en")).toBe("Hidden - not public");
  });
});

describe("isJobStatus", () => {
  it("accepts the five statuses and nothing else", () => {
    for (const value of ["draft", "open", "paused", "closed", "filled"]) expect(isJobStatus(value), value).toBe(true);
    for (const value of ["Open", "deleted", "", "toString", null, undefined, ["open"]]) expect(isJobStatus(value), String(value)).toBe(false);
  });
});

describe("publicWebsite", () => {
  it("links an http or https address by its host", () => {
    expect(publicWebsite("https://acme.example/careers?x=1")).toEqual({
      href: "https://acme.example/careers?x=1",
      label: "acme.example",
    });
    expect(publicWebsite("http://acme.example")).toEqual({ href: "http://acme.example/", label: "acme.example" });
  });

  it("links nothing for another scheme, for text that is no address, or for no value", () => {
    for (const value of ["javascript:alert(1)", "data:text/html,x", "ftp://acme.example", "acme.example", "  ", "", null]) {
      expect(publicWebsite(value), String(value)).toBeNull();
    }
  });

  it("links nothing for an address with a user name or password, which the label would hide", () => {
    for (const value of ["https://a:b@acme.example", "https://acme.example@evil.example", "https://user@acme.example"]) {
      expect(publicWebsite(value), value).toBeNull();
    }
  });
});
