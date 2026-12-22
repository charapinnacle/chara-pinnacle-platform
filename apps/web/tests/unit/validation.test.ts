import { describe, expect, it } from "vitest";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";

const AGE_CONFIRMATION = consentMessages("en").ageConfirmation;
import {
  acceptedSchema,
  ageConfirmationLabel,
  agreementParts,
  agreementText,
  consentMessage,
  displayTitle,
  isDraftDocument,
  unacceptedDocuments,
  type LegalDocumentSummary,
} from "@/lib/validation/consents";
import {
  fieldErrors,
  resendSchema,
  signUpFormSchema,
  signUpInputSchema,
  splitAccountChoice,
} from "@/lib/validation/sign-up";

const valid = {
  kind: "worker",
  email: "ana@example.test",
  password: "x".repeat(12),
  consents: [],
};

function messages(input: unknown): Record<string, string> {
  const result = signUpInputSchema("en").safeParse(input);
  return result.success ? {} : fieldErrors(result.error);
}

function document(slug: string, version: number): LegalDocumentSummary {
  return {
    slug,
    version,
    title: `Title of ${slug}`,
    publishedAt: "2026-10-01T00:00:00Z",
    changeSummary: "Changed.",
  };
}

describe("sign-up schema (FR-A1)", () => {
  it.each([
    [0, false],
    [11, false],
    [12, true],
    [72, true],
    [73, false],
  ])("a password of %i ASCII characters is accepted: %s", (length, accepted) => {
    const errors = messages({ ...valid, password: "x".repeat(length) });
    expect("password" in errors).toBe(!accepted);
  });

  it("names the password field in each password refusal and never returns the value", () => {
    for (const length of [0, 11, 73]) {
      const password = "p".repeat(length);
      const result = signUpInputSchema("en").safeParse({ ...valid, password });
      expect(result.success).toBe(false);
      const errors = fieldErrors(result.error!);
      expect(errors.password).toMatch(/^(Enter a password|Password )/);
      expect(JSON.stringify(errors)).not.toContain("pppp");
    }
  });

  it("limits the password to 72 bytes, the Auth limit", () => {
    expect(messages({ ...valid, password: "é".repeat(36) })).toEqual({});
    expect(messages({ ...valid, password: "é".repeat(37) }).password).toContain("too long");
  });

  it("trims and lowercases the email", () => {
    const result = signUpInputSchema("en").parse({ ...valid, email: "  Ana@Example.COM " });
    expect(result.email).toBe("ana@example.com");
  });

  it("refuses an email without an at sign, with a field message", () => {
    expect(messages({ ...valid, email: "ana.example.test" }).email).toBe(
      "Enter a valid email address.",
    );
  });

  it("accepts 254 characters of email and refuses 255", () => {
    const withLength = (length: number) =>
      `${"a".repeat(length - "@example.com".length)}@example.com`;
    expect(messages({ ...valid, email: withLength(254) })).toEqual({});
    expect(messages({ ...valid, email: withLength(255) }).email).toBeDefined();
  });

  it("requires the kind and accepts worker, company and the two partner types (FR-J1)", () => {
    const withoutKind = { email: valid.email, password: valid.password };
    expect(messages(withoutKind).kind).toBe("Choose your account type.");
    expect(messages({ ...valid, kind: "admin" }).kind).toBe("Choose your account type.");
    expect(messages({ ...valid, kind: "employer" }).kind).toBe("Choose your account type.");
    for (const kind of ["worker", "company", "recruitment_company", "staffing_company"]) {
      expect(messages({ ...valid, kind }), kind).toEqual({});
    }
  });

  it("FR-J1: the form keeps the Phase 1 wording without the partner choices and asks for an account type with them", () => {
    const kindError = (partners: boolean) => {
      const result = signUpFormSchema([], partners, "en").safeParse({ email: valid.email, password: valid.password, agreed: false });
      return result.success ? undefined : fieldErrors(result.error).kind;
    };
    expect(kindError(false)).toBe("Choose worker or employer.");
    expect(kindError(true)).toBe("Choose your account type.");
    expect(signUpFormSchema([], false, "en").safeParse({ ...valid, kind: "staffing_company", agreed: false }).success).toBe(false);
    expect(signUpFormSchema([], true, "en").safeParse({ ...valid, kind: "staffing_company", agreed: false }).success).toBe(true);
  });

  it("FR-J1: a partner choice is a company account of that type", () => {
    expect(splitAccountChoice("worker")).toEqual({ kind: "worker" });
    expect(splitAccountChoice("company")).toEqual({ kind: "company" });
    expect(splitAccountChoice("recruitment_company")).toEqual({ kind: "company", organizationType: "recruitment_company" });
    expect(splitAccountChoice("staffing_company")).toEqual({ kind: "company", organizationType: "staffing_company" });
  });

  it("allows at most 20 consent entries in the Server Action input", () => {
    const entries = (n: number) =>
      Array.from({ length: n }, () => ({ purpose: "terms-of-service", version: 0 }));
    expect(signUpInputSchema("en").safeParse({ ...valid, consents: entries(20) }).success).toBe(true);
    expect(signUpInputSchema("en").safeParse({ ...valid, consents: entries(21) }).success).toBe(false);
    expect(
      signUpInputSchema("en").safeParse({ ...valid, consents: [{ purpose: "x", version: 1.5 }] }).success,
    ).toBe(false);
  });

  it("validates the resend email the same way", () => {
    expect(resendSchema("en").parse({ email: " A@B.CO " }).email).toBe("a@b.co");
    expect(resendSchema("en").safeParse({ email: "nope" }).success).toBe(false);
  });
});

describe("how a form names a legal document (U67)", () => {
  it("strips the DRAFT: prefix for display and leaves the stored title alone", () => {
    expect(displayTitle("DRAFT: Terms of Service")).toBe("Terms of Service");
    expect(displayTitle("draft:Privacy Policy")).toBe("Privacy Policy");
    expect(displayTitle("Terms of Service")).toBe("Terms of Service");
    expect(displayTitle("The DRAFT: rules")).toBe("The DRAFT: rules");
  });

  it("calls a document a draft by its version 0 or its prefix", () => {
    expect(isDraftDocument({ title: "Terms", version: 0 })).toBe(true);
    expect(isDraftDocument({ title: "DRAFT: Terms", version: 4 })).toBe(true);
    expect(isDraftDocument({ title: "Terms", version: 1 })).toBe(false);
  });

  it("names a missing consent by the plain title", () => {
    expect(consentMessage({ slug: "privacy-policy", title: "DRAFT: Privacy Policy" }, "en")).toBe("Confirm that you have read the Privacy Policy to continue.");
    expect(consentMessage({ slug: "terms-of-service", title: "Terms of Service" }, "en")).toBe("Accept the Terms of Service to continue.");
  });

  it("reads the age confirmation as the plain sentence for a draft or a missing wording, and as the published wording otherwise", () => {
    expect(ageConfirmationLabel({ title: "DRAFT: Age confirmation", version: 0 }, "I am 18 or older. (DRAFT wording)", "en")).toBe(AGE_CONFIRMATION);
    expect(ageConfirmationLabel({ title: "Age confirmation", version: 2 }, null, "en")).toBe(AGE_CONFIRMATION);
    expect(ageConfirmationLabel({ title: "Age confirmation", version: 2 }, "I am an adult.", "en")).toBe("I am an adult.");
    expect(AGE_CONFIRMATION).toBe("I confirm that I am at least 18 years old.");
  });
});

describe("consent boxes (FR-A8, FR-A9)", () => {
  const documents = [
    document("terms-of-service", 3),
    document("age-18-plus", 1),
  ];

  it("asks for the one agreement box while there are documents to accept, and passes when it is ticked", () => {
    const result = signUpFormSchema(documents, false, "en").safeParse({ ...valid, agreed: false });
    expect(result.success).toBe(false);
    expect(fieldErrors(result.error!).agreed).toBe("Accept the agreements to create an account.");
    expect(signUpFormSchema(documents, false, "en").safeParse({ ...valid, agreed: true }).success).toBe(true);
    expect(signUpFormSchema([], false, "en").safeParse({ ...valid, agreed: false }).success).toBe(true);
  });

  it("words the one box as a single sentence: the contracts accepted, the privacy notice read and the age confirmed", () => {
    const titled = (slug: string, title: string, version = 1) => ({ ...document(slug, version), title });
    const terms = titled("terms-of-service", "DRAFT: Terms of Service");
    const privacy = titled("privacy-policy", "Privacy Policy");
    const workerTerms = titled("worker-terms", "Worker Terms");
    const age = titled("age-18-plus", "DRAFT: Age confirmation", 0);
    const worker = agreementParts([terms, privacy, workerTerms, age], "I am 18 or older. (DRAFT wording)", "en");
    expect(agreementText(worker)).toBe(
      "I accept the Terms of Service and the Worker Terms, I have read the Privacy Policy, and I confirm that I am at least 18 years old.",
    );
    expect(worker.filter((part) => typeof part !== "string")).toEqual([terms, workerTerms, privacy]);
    expect(agreementText(agreementParts([terms, privacy, titled("employer-terms", "Employer Terms")], null, "en"))).toBe(
      "I accept the Terms of Service and the Employer Terms, and I have read the Privacy Policy.",
    );
    expect(agreementText(agreementParts([terms, titled("partner-terms", "Partner Terms"), titled("staffing-company-terms", "Staffing Company Terms")], null, "en"))).toBe(
      "I accept the Terms of Service, the Partner Terms and the Staffing Company Terms.",
    );
    const approvedAge = titled("age-18-plus", "Age confirmation", 1);
    expect(agreementText(agreementParts([terms, approvedAge], "I am an adult.", "en"))).toBe("I accept the Terms of Service. I am an adult.");
  });

  it("reports a missing box as refused, not as a type error", () => {
    const result = acceptedSchema(documents, "en").safeParse({});
    expect(result.success).toBe(false);
    expect(result.error!.issues.map((issue) => issue.message)).toEqual([
      consentMessage(documents[0], "en"),
      consentMessage(documents[1], "en"),
    ]);
  });

  it("lists the documents without a matching entry of the same version", () => {
    expect(
      unacceptedDocuments(documents, [
        { purpose: "terms-of-service", version: 2 },
        { purpose: "age-18-plus", version: 1 },
      ]).map((d) => d.slug),
    ).toEqual(["terms-of-service"]);
    expect(unacceptedDocuments(documents, [])).toHaveLength(2);
  });
});
