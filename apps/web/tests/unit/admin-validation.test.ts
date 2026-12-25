import { describe, expect, it } from "vitest";
import {
  auditFilterSchema,
  grantFormSchema,
  jobCursorSchema,
  jobModerationInputSchema,
  legalDocumentSchema,
  mfaResetFormSchema,
  moderationInputSchema,
  rangeSchema,
  searchTermSchema,
  staffReasonSchemaIn,
  statementSchema,
} from "@/lib/validation/admin";

const ID = "6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11";

function message(result: { success: boolean; error?: { issues: { message: string }[] } }): string | undefined {
  return result.error?.issues[0].message;
}

describe("the search term", () => {
  it("is trimmed, then needs 3 to 100 characters", () => {
    expect(searchTermSchema("en").safeParse("ab")).toMatchObject({ success: false });
    expect(message(searchTermSchema("en").safeParse("  ab  "))).toBe("Enter at least 3 characters.");
    expect(searchTermSchema("en").parse("  abc  ")).toBe("abc");
    expect(searchTermSchema("en").safeParse("a".repeat(100)).success).toBe(true);
    expect(searchTermSchema("en").safeParse("a".repeat(101)).success).toBe(false);
  });
});

describe("the messages", () => {
  it("are in the page's language", () => {
    expect(message(searchTermSchema("de").safeParse("ab"))).toBe("Geben Sie mindestens 3 Zeichen ein.");
    expect(message(rangeSchema("pl").safeParse({ from: "2024-01-01", to: "2025-01-01" }))).toBe("Wybierz najwyżej 366 dni.");
    expect(message(statementSchema("lt").safeParse("short"))).toBe("Nurodykite bent 10 simbolių priežastį.");
  });
});

describe("the statement of reasons", () => {
  it("needs 10 to 2000 characters after trimming", () => {
    expect(statementSchema("en").safeParse(" 123456789 ").success).toBe(false);
    expect(statementSchema("en").parse(`  ${"x".repeat(10)}  `)).toBe("x".repeat(10));
    expect(statementSchema("en").safeParse("x".repeat(2000)).success).toBe(true);
    expect(statementSchema("en").safeParse("x".repeat(2001)).success).toBe(false);
    expect(statementSchema("en").safeParse(undefined).success).toBe(false);
  });

  it("is shorter for the staff actions, which keep the limit of 500", () => {
    expect(staffReasonSchemaIn("en").safeParse("x".repeat(500)).success).toBe(true);
    expect(staffReasonSchemaIn("en").safeParse("x".repeat(501)).success).toBe(false);
  });

  it("travels with a target, an id and a direction, and nothing else is accepted", () => {
    const valid = { reason: "Fake profile reported 3x.", target: "user", id: ID, to: "suspended" };
    expect(moderationInputSchema("en").safeParse(valid).success).toBe(true);
    expect(moderationInputSchema("en").safeParse({ ...valid, target: "job" }).success).toBe(false);
    expect(moderationInputSchema("en").safeParse({ ...valid, to: "deleted" }).success).toBe(false);
    expect(moderationInputSchema("en").safeParse({ ...valid, id: "1" }).success).toBe(false);
  });
});

describe("the moderation of a vacancy", () => {
  const valid = { reason: "Asks for a fee before hiring.", id: ID, action: "hide" };

  it("travels with a vacancy id and hide or unhide, and nothing else is accepted", () => {
    expect(jobModerationInputSchema("en").safeParse(valid).success).toBe(true);
    expect(jobModerationInputSchema("en").safeParse({ ...valid, action: "unhide" }).success).toBe(true);
    expect(jobModerationInputSchema("en").safeParse({ ...valid, action: "delete" }).success).toBe(false);
    expect(jobModerationInputSchema("en").safeParse({ ...valid, id: "1" }).success).toBe(false);
    expect(message(jobModerationInputSchema("en").safeParse({ ...valid, reason: "short" }))).toBe("Give a reason of at least 10 characters.");
  });

  it("pages by a time and an id, or from the start", () => {
    expect(jobCursorSchema.safeParse(null).success).toBe(true);
    expect(jobCursorSchema.safeParse({ at: "2026-10-01T10:00:00.123456+00:00", id: ID }).success).toBe(true);
    expect(jobCursorSchema.safeParse({ at: "yesterday", id: ID }).success).toBe(false);
    expect(jobCursorSchema.safeParse({ at: "2026-10-01T10:00:00Z", id: 5 }).success).toBe(false);
  });
});

describe("the audit filter", () => {
  const empty = { actor: "", action: "", entityType: "", entityId: "", from: "", to: "" };

  it("accepts the empty filter, a user id and days", () => {
    expect(auditFilterSchema("en").safeParse(empty).success).toBe(true);
    expect(auditFilterSchema("en").safeParse({ ...empty, actor: ID, from: "2026-01-01", to: "2026-01-01" }).success).toBe(true);
  });

  it("names a user id that is not one", () => {
    expect(message(auditFilterSchema("en").safeParse({ ...empty, actor: "bob" }))).toBe("Enter a valid user id.");
  });

  it("names a start after the end, and a date that is not a day", () => {
    expect(message(auditFilterSchema("en").safeParse({ ...empty, from: "2026-02-01", to: "2026-01-31" }))).toBe(
      "The start date must not be after the end date.",
    );
    expect(auditFilterSchema("en").safeParse({ ...empty, from: "2026-02-30" }).success).toBe(false);
    expect(auditFilterSchema("en").safeParse({ ...empty, to: "tomorrow" }).success).toBe(false);
  });

  it("bounds the text filters", () => {
    expect(auditFilterSchema("en").safeParse({ ...empty, action: "a".repeat(101) }).success).toBe(false);
    expect(auditFilterSchema("en").safeParse({ ...empty, entityId: "a".repeat(201) }).success).toBe(false);
  });
});

describe("the statistics range", () => {
  it("accepts one day and 366 days", () => {
    expect(rangeSchema("en").safeParse({ from: "2026-03-01", to: "2026-03-01" }).success).toBe(true);
    expect(rangeSchema("en").safeParse({ from: "2026-01-01", to: "2026-12-31" }).success).toBe(true);
    expect(rangeSchema("en").safeParse({ from: "2024-01-01", to: "2024-12-31" }).success).toBe(true);
  });

  it("refuses 367 days, a start after the end and a date that does not exist", () => {
    expect(message(rangeSchema("en").safeParse({ from: "2024-01-01", to: "2025-01-01" }))).toBe("Choose at most 366 days.");
    expect(message(rangeSchema("en").safeParse({ from: "2026-03-02", to: "2026-03-01" }))).toBe(
      "The start date must not be after the end date.",
    );
    expect(rangeSchema("en").safeParse({ from: "2026-13-01", to: "2026-13-02" }).success).toBe(false);
  });
});

describe("the legal document form", () => {
  const valid = { slug: "privacy-policy", title: "Privacy policy", body: "The text.", changeSummary: "Adds retention periods.", isDraft: false };

  it("accepts a document, as a draft or as approved", () => {
    expect(legalDocumentSchema("en").safeParse(valid).success).toBe(true);
    expect(legalDocumentSchema("en").safeParse({ ...valid, isDraft: true }).success).toBe(true);
  });

  it.each([undefined, "true", 1])("refuses %s as the draft mark", (isDraft) => {
    expect(legalDocumentSchema("en").safeParse({ ...valid, isDraft }).success).toBe(false);
  });

  it.each([
    ["Bad_Slug"],
    ["ab"],
    ["double--dash"],
    ["a".repeat(61)],
    ["-lead"],
  ])("refuses the name %s", (slug) => {
    expect(legalDocumentSchema("en").safeParse({ ...valid, slug }).success).toBe(false);
  });

  it("bounds the title, the text and the change summary", () => {
    expect(legalDocumentSchema("en").safeParse({ ...valid, title: "ab" }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, title: "t".repeat(201) }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, body: "   " }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, body: "b".repeat(200_001) }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, changeSummary: "Too short" }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, changeSummary: "s".repeat(1001) }).success).toBe(false);
    expect(legalDocumentSchema("en").safeParse({ ...valid, body: "b".repeat(200_000), changeSummary: "s".repeat(1000) }).success).toBe(true);
  });
});

describe("the staff forms", () => {
  it("grant a role to an email address, normalised, with a role from the list", () => {
    const parsed = grantFormSchema("en").parse({ email: " Nia@Example.TEST ", role: "trust_safety", reason: "New hire, ticket 4812" });
    expect(parsed).toEqual({ email: "nia@example.test", role: "trust_safety", reason: "New hire, ticket 4812" });
    expect(message(grantFormSchema("en").safeParse({ email: "nia@example.test", role: "", reason: "New hire, ticket 4812" }))).toBe("Choose a role.");
    expect(grantFormSchema("en").safeParse({ email: "nia@example.test", role: "owner", reason: "New hire, ticket 4812" }).success).toBe(false);
  });

  it("reset two-step verification only with the box ticked, a user id and a reason", () => {
    const valid = { userId: ID, identityChecked: true, reason: "Lost the phone, identity checked" };
    expect(mfaResetFormSchema("en").safeParse(valid).success).toBe(true);
    expect(message(mfaResetFormSchema("en").safeParse({ ...valid, identityChecked: false }))).toBe(
      "Confirm that you verified this person's identity.",
    );
    expect(message(mfaResetFormSchema("en").safeParse({ ...valid, userId: "x" }))).toBe("Enter a valid user id.");
    expect(mfaResetFormSchema("en").safeParse({ ...valid, reason: "123456789" }).success).toBe(false);
  });
});
