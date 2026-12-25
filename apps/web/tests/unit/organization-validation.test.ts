import { describe, expect, it } from "vitest";
import { fieldErrors } from "@/lib/validation/sign-up";
import {
  companyStepSchema,
  organizationInputSchema,
  organizationProfileSchema,
  partnerOrganizationInputSchema,
  type OrganizationFormInput,
} from "@/lib/validation/organization";

const valid: OrganizationFormInput = {
  legalName: "Acme Bau GmbH",
  displayName: "Acme Bau",
  country: "DE",
  industry: "F",
  industryOther: "",
  website: "https://acme-bau.example",
  identifierKind: "vat_number",
  identifier: "DE123456789",
};

function parse(overrides: Partial<OrganizationFormInput>) {
  return organizationInputSchema("en").safeParse({ ...valid, ...overrides });
}

function errorsFor(overrides: Partial<OrganizationFormInput>) {
  const result = parse(overrides);
  return result.success ? {} : fieldErrors(result.error);
}

describe("organization input schema", () => {
  it("accepts a complete registration and states the employer type", () => {
    const result = parse({});
    expect(result.success && result.data).toEqual({
      type: "employer",
      legalName: "Acme Bau GmbH",
      displayName: "Acme Bau",
      country: "DE",
      industry: "F",
      industryOther: null,
      website: "https://acme-bau.example",
      identifier: "DE123456789",
      identifierKind: "vat_number",
    });
  });

  it.each([
    ["", false],
    ["a", false],
    ["  ", false],
    ["ab", true],
    ["a".repeat(200), true],
    ["a".repeat(201), false],
  ])("legal name %j passes: %s", (legalName, passes) => {
    expect(parse({ legalName }).success).toBe(passes);
    if (!passes) expect(Object.keys(errorsFor({ legalName }))).toEqual(["legalName"]);
  });

  it("trims the legal name", () => {
    const result = parse({ legalName: "  Acme Bau GmbH  " });
    expect(result.success && result.data.legalName).toBe("Acme Bau GmbH");
  });

  it("defaults an empty display name to the legal name and refuses 201 characters", () => {
    for (const displayName of ["", "   "]) {
      const result = parse({ displayName });
      expect(result.success && result.data.displayName).toBe("Acme Bau GmbH");
    }
    expect(parse({ displayName: "d".repeat(200) }).success).toBe(true);
    expect(Object.keys(errorsFor({ displayName: "d".repeat(201) }))).toEqual(["displayName"]);
  });

  it.each([
    ["DE", "DE"],
    ["de", "DE"],
    [" de ", "DE"],
  ])("country %j becomes %s", (input, expected) => {
    const result = parse({ country: input });
    expect(result.success && result.data.country).toBe(expected);
  });

  it.each(["D", "DEU", "", "1A"])("refuses the country %j with a field message", (country) => {
    expect(Object.keys(errorsFor({ country }))).toEqual(["country"]);
  });

  it("requires an industry code and leaves its existence to the database", () => {
    const result = parse({ industry: " f " });
    expect(result.success && result.data.industry).toBe("F");
    for (const industry of ["", "   "]) {
      expect(Object.keys(errorsFor({ industry }))).toEqual(["industry"]);
    }
  });

  it("asks for the industry in the company's own words with Other, and keeps them only then", () => {
    expect(Object.keys(errorsFor({ industry: "Z" }))).toEqual(["industryOther"]);
    expect(Object.keys(errorsFor({ industry: "Z", industryOther: " a " }))).toEqual(["industryOther"]);
    expect(Object.keys(errorsFor({ industry: "Z", industryOther: "a".repeat(81) }))).toEqual(["industryOther"]);
    expect(Object.keys(errorsFor({ industry: "Z", industryOther: "Drone\u0007 inspection" }))).toEqual(["industryOther"]);
    const other = parse({ industry: "z", industryOther: " Drone inspection " });
    expect(other.success && other.data).toMatchObject({ industry: "Z", industryOther: "Drone inspection" });
    const listed = parse({ industry: "F", industryOther: "Drone inspection" });
    expect(listed.success && listed.data.industryOther).toBeNull();
  });

  it.each([
    ["https://acme-bau.example", true],
    ["http://acme-bau.example/path?q=1", true],
    ["javascript:alert(1)", false],
    ["ftp://x.example", false],
    ["https://", false],
    ["https:example.com", false],
    ["http:///x", false],
    ["https://exa mple.example", false],
    [`https://a.example/${"p".repeat(2048 - "https://a.example/".length)}`, true],
    [`https://a.example/${"p".repeat(2049 - "https://a.example/".length)}`, false],
  ])("website %j passes: %s", (website, passes) => {
    expect(parse({ website }).success).toBe(passes);
    if (!passes) expect(Object.keys(errorsFor({ website }))).toEqual(["website"]);
  });

  it("makes an empty website null", () => {
    for (const website of ["", "  "]) {
      const result = parse({ website });
      expect(result.success && result.data.website).toBeNull();
    }
  });

  it("always states the employer type, whatever is submitted", () => {
    const result = organizationInputSchema("en").safeParse({ ...valid, type: "recruitment_company" });
    expect(result.success && result.data.type).toBe("employer");
  });

  it("normalises the identifier and needs its kind", () => {
    const result = parse({ identifier: "de 123.456-789/0", identifierKind: "registration_number" });
    expect(result.success && [result.data.identifier, result.data.identifierKind]).toEqual([
      "DE1234567890",
      "registration_number",
    ]);
    expect(Object.keys(errorsFor({ identifierKind: "" }))).toEqual(["identifierKind"]);
    expect(Object.keys(errorsFor({ identifierKind: "passport" }))).toEqual(["identifierKind"]);
  });

  it.each(["x1", "a".repeat(33), "AB#1234"])("refuses the identifier %j", (identifier) => {
    expect(Object.keys(errorsFor({ identifier }))).toEqual(["identifier"]);
  });

  it("accepts 4 and 32 characters", () => {
    expect(parse({ identifier: "ab/12" }).success).toBe(true);
    expect(parse({ identifier: "A".repeat(32) }).success).toBe(true);
  });

  it("makes an empty identifier null with a null kind, whatever the kind says", () => {
    const result = parse({ identifier: "  ", identifierKind: "vat_number" });
    expect(result.success && [result.data.identifier, result.data.identifierKind]).toEqual([null, null]);
  });
});

describe("organization profile schema", () => {
  const profile = { legalName: "Acme Bau GmbH", displayName: "", country: "de", city: "", industry: "f", industryOther: "", website: "", description: "" };
  const profileErrors = (overrides: Record<string, unknown>) => {
    const result = organizationProfileSchema("en").safeParse({ ...profile, ...overrides });
    return result.success ? {} : fieldErrors(result.error);
  };

  it("applies the registration rules to the company details and has no identifier", () => {
    expect(organizationProfileSchema("en").parse({ ...profile, identifier: "DE123456789" })).toEqual({ ...profile, country: "DE", industry: "F" });
    expect(Object.keys(profileErrors({ legalName: " A ", displayName: "d".repeat(201), country: "DEU", industry: " ", website: "ftp://x.example" })).sort()).toEqual([
      "country",
      "displayName",
      "industry",
      "legalName",
      "website",
    ]);
    expect(profileErrors({ legalName: "a".repeat(200), displayName: "d".repeat(200), website: "https://acme.example/jobs" })).toEqual({});
    expect(Object.keys(profileErrors({ industry: "Z" }))).toEqual(["industryOther"]);
    expect(profileErrors({ industry: "Z", industryOther: "Drone inspection" })).toEqual({});
  });

  it("keeps the description as typed inside, trims its ends and allows it to be empty", () => {
    const text = "We build halls.\n\n  Founded in 1999.";
    expect(organizationProfileSchema("en").parse({ ...profile, description: `  \n${text}\n ` }).description).toBe(text);
    expect(organizationProfileSchema("en").parse({ ...profile, description: " \n " }).description).toBe("");
  });

  it("takes an optional city of up to 100 characters, trimmed", () => {
    expect(organizationProfileSchema("en").parse({ ...profile, city: " Hamburg " }).city).toBe("Hamburg");
    expect(profileErrors({ city: "c".repeat(100) })).toEqual({});
    expect(Object.keys(profileErrors({ city: "c".repeat(101) }))).toEqual(["city"]);
  });

  it("accepts 2000 characters in the description and refuses 2001, naming the field", () => {
    expect(profileErrors({ description: "d".repeat(2000) })).toEqual({});
    expect(Object.keys(profileErrors({ description: "d".repeat(2001) }))).toEqual(["description"]);
  });
});

describe("partner Company step schema (FR-J1 AC12)", () => {
  const about = "We recruit welders and electricians from the Philippines for employers in Germany.";
  const partner = { ...valid, industry: "", identifier: "CS 2019-04512", identifierKind: "registration_number", description: about };

  it("requires the identifier and its kind, and normalises the identifier", () => {
    const empty = partnerOrganizationInputSchema("en").safeParse({ ...partner, identifier: "", identifierKind: "" });
    expect(empty.success ? {} : fieldErrors(empty.error)).toEqual({
      identifier: "Enter the registration number, VAT number or other identifier of your company.",
    });
    const noKind = partnerOrganizationInputSchema("en").safeParse({ ...partner, identifierKind: "" });
    expect(noKind.success ? {} : fieldErrors(noKind.error)).toEqual({ identifierKind: "Choose the type of identifier." });
    const parsed = partnerOrganizationInputSchema("en").parse(partner);
    expect(parsed).toMatchObject({ identifier: "CS201904512", identifierKind: "registration_number", description: about, industry: "" });
    expect(parsed).not.toHaveProperty("type");
  });

  it("requires a description of at least 50 characters and no industry", () => {
    for (const description of ["", "  ", "We recruit welders."]) {
      const short = partnerOrganizationInputSchema("en").safeParse({ ...partner, description });
      expect(short.success ? {} : fieldErrors(short.error), JSON.stringify(description)).toEqual({
        description: "Describe your company in at least 50 characters.",
      });
    }
    expect(partnerOrganizationInputSchema("en").parse({ ...partner, description: ` ${"a".repeat(50)} ` }).description).toHaveLength(50);
    expect(partnerOrganizationInputSchema("en").safeParse({ ...partner, industry: "" }).success).toBe(true);
  });

  it("keeps a description of up to 2000 characters, trimmed, and refuses a longer one", () => {
    expect(partnerOrganizationInputSchema("en").parse({ ...partner, description: ` ${"a".repeat(2000)} ` }).description).toHaveLength(2000);
    const long = partnerOrganizationInputSchema("en").safeParse({ ...partner, description: "a".repeat(2001) });
    expect(long.success ? {} : fieldErrors(long.error)).toEqual({
      description: "The description can have at most 2000 characters.",
    });
  });

  it("refuses control characters in the description but keeps tabs and line breaks", () => {
    const text = "Nurses\tand carers for hospitals and care homes.\r\nSince 2019, in Germany.";
    expect(partnerOrganizationInputSchema("en").parse({ ...partner, description: text }).description).toBe(text);
    for (const control of ["\u0000", "\u0007", "\u001b", "\u007f"]) {
      const result = partnerOrganizationInputSchema("en").safeParse({ ...partner, description: `${about}${control}` });
      expect(result.success ? {} : fieldErrors(result.error), JSON.stringify(control)).toEqual({
        description: "Remove the control characters from the description.",
      });
    }
  });

  it("lets the employer form leave the identifier empty, as in Phase 1", () => {
    expect(companyStepSchema(false, "en").safeParse({ ...partner, industry: "C", identifier: "", identifierKind: "" }).success).toBe(true);
    expect(companyStepSchema(true, "en").safeParse({ ...partner, identifier: "", identifierKind: "" }).success).toBe(false);
  });
});
