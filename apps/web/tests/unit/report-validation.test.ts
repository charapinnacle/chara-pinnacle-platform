import { describe, expect, it } from "vitest";
import { reportsMessages } from "@/lib/i18n/messages/admin/reports";
import { fieldErrors } from "@/lib/validation/sign-up";
import {
  reportMoveInputSchema,
  reportListStatuses,
  reportReferenceSchema,
  reportCursorSchema,
  reportFormSchemaFor,
  reportInputSchema,
  reportListFilterSchema,
  reportQueueCursorSchema,
  reportQueueCursorParam,
  reportCategoryOptionsFor,
  reportCategoryOptions,
  reportCategorySchema,
  isFeeDemand,
  closesWithNote,
  reportDecisionInputSchema,
  reportDecisionsFor,
  decisionOfOption,
  reportReference,
} from "@/lib/validation/report";
import { reportPath } from "@/lib/routes";

const ID = "6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11";
const valid = {
  link: `/en/jobs/${ID}`,
  category: "misleading_or_fraud",
  details: "The vacancy asks for a fee before any work.",
  email: "",
  goodFaith: true,
};

function errorsOf(type: Parameters<typeof reportFormSchemaFor>[0], known: boolean, over: Record<string, unknown> = {}) {
  const result = reportFormSchemaFor(type, known, "en").safeParse({ ...valid, ...over });
  return result.success ? {} : fieldErrors(result.error);
}

describe("the report form", () => {
  it("accepts a complete report of each kind", () => {
    expect(errorsOf("job", false)).toEqual({});
    expect(errorsOf("company", false)).toEqual({});
    expect(errorsOf("content", false, { link: "/en/pricing" })).toEqual({});
    expect(errorsOf("profile", true, { link: "" })).toEqual({});
  });

  it("asks for a link only when the target is not known, and checks it by the kind", () => {
    expect(Object.keys(errorsOf("job", false, { link: "welder" }))).toEqual(["link"]);
    expect(errorsOf("job", true, { link: "" })).toEqual({});
    expect(Object.keys(errorsOf("content", false, { link: "//evil.example" }))).toEqual(["link"]);
  });

  it("needs a category from the list", () => {
    expect(Object.keys(errorsOf("job", true, { category: "" }))).toEqual(["category"]);
    expect(Object.keys(errorsOf("job", true, { category: "spam" }))).toEqual(["category"]);
  });

  it("needs 20 to 2000 characters of text after trimming", () => {
    expect(Object.keys(errorsOf("job", true, { details: "Nineteen chars 19.." }))).toEqual(["details"]);
    expect(Object.keys(errorsOf("job", true, { details: ` ${"x".repeat(19)} ` }))).toEqual(["details"]);
    expect(errorsOf("job", true, { details: "y".repeat(20) })).toEqual({});
    expect(errorsOf("job", true, { details: "y".repeat(2000) })).toEqual({});
    expect(Object.keys(errorsOf("job", true, { details: "y".repeat(2001) }))).toEqual(["details"]);
  });

  it("counts characters as the database does: ten emoji are ten characters, too few", () => {
    expect(Object.keys(errorsOf("job", true, { details: "😀".repeat(10) }))).toEqual(["details"]);
    expect(errorsOf("job", true, { details: "😀".repeat(20) })).toEqual({});
    expect(errorsOf("job", true, { details: "😀".repeat(2000) })).toEqual({});
    expect(Object.keys(errorsOf("job", true, { details: "😀".repeat(2001) }))).toEqual(["details"]);
  });

  it("makes the email optional but valid when given", () => {
    expect(errorsOf("job", true, { email: "  " })).toEqual({});
    expect(errorsOf("job", true, { email: "reporter@example.test" })).toEqual({});
    expect(Object.keys(errorsOf("job", true, { email: "reporter" }))).toEqual(["email"]);
  });

  it("requires the statement of good faith", () => {
    expect(Object.keys(errorsOf("job", true, { goodFaith: false }))).toEqual(["goodFaith"]);
  });
});

describe("the input of the action", () => {
  const input = { type: "job", target: `/en/jobs/${ID}`, category: "other", details: valid.details, email: "", goodFaith: true };

  it("accepts a report and trims what it keeps", () => {
    const parsed = reportInputSchema("en").parse({ ...input, target: ` ${input.target} `, details: `  ${valid.details}  ` });
    expect(parsed.target).toBe(input.target);
    expect(parsed.details).toBe(valid.details);
  });

  it("refuses an unknown kind, an empty target and a missing statement of good faith", () => {
    expect(reportInputSchema("en").safeParse({ ...input, type: "account" }).success).toBe(false);
    expect(reportInputSchema("en").safeParse({ ...input, target: " " }).success).toBe(false);
    expect(reportInputSchema("en").safeParse({ ...input, goodFaith: false }).success).toBe(false);
  });
});

describe("moving a report", () => {
  it("needs a reason of 10 to 2000 characters, as every statement of reasons", () => {
    const move = { id: 7, status: "dismissed", reason: "Nothing in it breaks the rules." };
    expect(reportMoveInputSchema.safeParse(move).success).toBe(true);
    expect(reportMoveInputSchema.safeParse({ ...move, status: "in_review" }).success).toBe(true);
    expect(reportMoveInputSchema.safeParse({ ...move, reason: "short" }).success).toBe(false);
    expect(reportMoveInputSchema.safeParse({ ...move, reason: "n".repeat(2001) }).success).toBe(false);
  });

  it("moves to review, actioned or dismissed only, for a report that has an id", () => {
    const move = { id: 7, status: "actioned", reason: "The vacancy was hidden." };
    expect(reportMoveInputSchema.safeParse(move).success).toBe(true);
    expect(reportMoveInputSchema.safeParse({ ...move, status: "new" }).success).toBe(false);
    expect(reportMoveInputSchema.safeParse({ ...move, id: 0 }).success).toBe(false);
  });
});

describe("the filters and the cursor of the lists", () => {
  it("names every status of the filter once, in words", () => {
    const { listStatuses, statuses } = reportsMessages("en");
    expect(Object.keys({ open: listStatuses.open, ...statuses, all: listStatuses.all })).toEqual([...reportListStatuses]);
  });

  it("falls back to the open reports for a status it does not know, and drops an unknown kind", () => {
    expect(reportListFilterSchema.parse({})).toEqual({ status: "open" });
    expect(reportListFilterSchema.parse({ status: "bogus", type: "account" })).toEqual({ status: "open" });
    expect(reportListFilterSchema.parse({ status: "dismissed", type: "company" })).toEqual({ status: "dismissed", type: "company" });
  });

  it("reads the cursor of a reporter's list from the address and refuses a made-up one", () => {
    expect(reportCursorSchema.parse({ at: "2026-10-11T10:00:00.123456+00:00", id: "42" })).toEqual({ at: "2026-10-11T10:00:00.123456+00:00", id: 42 });
    expect(reportCursorSchema.safeParse({ at: "yesterday", id: "42" }).success).toBe(false);
    expect(reportCursorSchema.safeParse({ at: "2026-10-11T10:00:00+00:00", id: "-1" }).success).toBe(false);
    expect(reportCursorSchema.safeParse({}).success).toBe(false);
  });
});

describe("the cursor of the open queue (FR-S1 AC3)", () => {
  it("round-trips the priority, due time and id of the last row through one query value", () => {
    const cursor = { priority: 1, dueAt: "2026-10-12T08:00:00.123456+00:00", id: 42 };
    expect(reportQueueCursorParam(cursor)).toBe("1_2026-10-12T08:00:00.123456+00:00_42");
    expect(reportQueueCursorSchema.parse(reportQueueCursorParam(cursor))).toEqual(cursor);
    expect(reportQueueCursorSchema.parse(reportQueueCursorParam({ id: 7 }))).toEqual({ id: 7 });
  });

  it("refuses a made-up cursor", () => {
    for (const value of ["", "abc", "1_2026-10-12T08:00:00Z", "0_2026-10-12T08:00:00Z_4", "1_yesterday_4", "1_2026-10-12T08:00:00Z_-4", "1_2026-10-12T08:00:00Z_4_5", "-3"]) {
      expect(reportQueueCursorSchema.safeParse(value).success, value).toBe(false);
    }
  });
});

describe("fee demands (FR-J3 AC8, FR-S1 AC10)", () => {
  it("names the fee category as a worker experienced it on a partner profile, and keeps the Phase 1 label elsewhere", () => {
    const label = (type: Parameters<typeof reportCategoryOptionsFor>[0]) =>
      reportCategoryOptionsFor(type, "en").find((option) => option.value === "fee_demanded_from_worker")?.label;
    expect(label("partner_profile")).toBe("The company asked me to pay a fee");
    expect(label("candidate_submission")).toBe("The company asked me to pay a fee");
    expect(label("job")).toBe("A fee is demanded from the worker");
    expect(reportCategoryOptionsFor("partner_profile", "en").map((option) => option.value)).toEqual(reportCategoryOptions("en").map((option) => option.value));
  });

  it("tells a fee demand from the other categories", () => {
    expect(isFeeDemand("fee_demanded_from_worker")).toBe(true);
    expect(isFeeDemand("misleading_or_fraud")).toBe(false);
    expect(isFeeDemand("")).toBe(false);
  });

  it("links the report of a partner profile with the slug and, for a fee demand, the category chosen", () => {
    expect(reportPath("en", "partner_profile", "manila-skills")).toBe("/en/report?type=partner_profile&partner=manila-skills");
    expect(reportPath("en", "partner_profile", "manila-skills", "fee_demanded_from_worker")).toBe(
      "/en/report?type=partner_profile&partner=manila-skills&category=fee_demanded_from_worker",
    );
    expect(reportPath("en", "content", "/en/pricing")).toBe("/en/report?type=content&path=%2Fen%2Fpricing");
    expect(reportPath("en", "company", ID)).toBe(`/en/report?type=company&job=${ID}`);
  });

  it("preselects only a category of the list", () => {
    expect(reportCategorySchema.safeParse("fee_demanded_from_worker").success).toBe(true);
    expect(reportCategorySchema.safeParse("pay_me").success).toBe(false);
  });
});

describe("the reference of a report", () => {
  it("has six digits or more, so that a reference past a million is not cut", () => {
    expect(reportReferenceSchema.safeParse({ reference: "R-000042", is_duplicate: false }).success).toBe(true);
    expect(reportReferenceSchema.safeParse({ reference: "R-1234567", is_duplicate: true }).success).toBe(true);
    expect(reportReferenceSchema.safeParse({ reference: "R-42", is_duplicate: false }).success).toBe(false);
  });
});

describe("the decisions on a report (FR-S1 AC4, AC10)", () => {
  const org = (status: "active" | "suspended", moderationState: "visible" | "hidden" | "org_suspended" | null) => ({ status, moderationState });

  it("offers a hide for a visible vacancy or partner profile, a suspension of an active organisation, and always a dismissal", () => {
    expect(reportDecisionsFor({ targetType: "partner_profile", job: null, organization: org("active", "visible") })).toEqual(["hide", "suspend_organization", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "job", job: { moderationState: "visible" }, organization: org("active", null) })).toEqual(["hide", "suspend_organization", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "company", job: { moderationState: "visible" }, organization: org("active", null) })).toEqual(["suspend_organization", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "profile", job: { moderationState: "visible" }, organization: org("active", null) })).toEqual(["dismiss"]);
    expect(reportDecisionsFor({ targetType: "content", job: null, organization: null })).toEqual(["dismiss"]);
  });

  it("offers the decision in effect for a second report on one partner: the hidden profile or the suspended organisation", () => {
    expect(reportDecisionsFor({ targetType: "partner_profile", job: null, organization: org("active", "hidden") })).toEqual(["hide_in_effect", "suspend_organization", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "partner_profile", job: null, organization: org("suspended", "org_suspended") })).toEqual(["suspend_in_effect", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "partner_profile", job: null, organization: org("suspended", "hidden") })).toEqual(["hide_in_effect", "suspend_in_effect", "dismiss"]);
    expect(reportDecisionsFor({ targetType: "job", job: { moderationState: "hidden" }, organization: org("active", null) })).toEqual(["hide_in_effect", "suspend_organization", "dismiss"]);
    expect(decisionOfOption.hide_in_effect).toBe("hide");
    expect(decisionOfOption.suspend_in_effect).toBe("suspend_organization");
  });

  it("offers a hide, a suspension of the item's organisation and a dismissal for a job order, response or submission (V57)", () => {
    for (const targetType of ["requirement", "partner_response", "candidate_submission"] as const) {
      expect(reportDecisionsFor({ targetType, job: null, item: { moderationState: "visible" }, organization: org("active", null) })).toEqual([
        "hide",
        "suspend_organization",
        "dismiss",
      ]);
      expect(reportDecisionsFor({ targetType, job: null, item: { moderationState: "hidden" }, organization: org("suspended", null) })).toEqual([
        "hide_in_effect",
        "suspend_in_effect",
        "dismiss",
      ]);
      expect(reportDecisionsFor({ targetType, job: null, item: { moderationState: "org_suspended" }, organization: org("suspended", null) })).toEqual([
        "suspend_in_effect",
        "dismiss",
      ]);
      expect(closesWithNote(targetType)).toBe(false);
    }
    expect(reportDecisionsFor({ targetType: "requirement", job: null, item: null, organization: null })).toEqual(["dismiss"]);
  });

  it("names a hidden item by its kind", () => {
    const t = reportsMessages("en");
    expect(t.itemHidden.partner_response).toBe("Partner response hidden");
    expect(t.decisions.content_hidden).toBe("Partner profile hidden");
    expect(t.decisions.organization_suspended).toBe("Organisation suspended");
  });

  it("links the report form of a job order, response or submission by its id", () => {
    const id = "6a7b8c9d-0e1f-4a2b-8c3d-4e5f6a7b8c9d";
    expect(reportPath("en", "requirement", id)).toBe(`/en/report?type=requirement&requirement=${id}`);
    expect(reportPath("en", "partner_response", id)).toBe(`/en/report?type=partner_response&response=${id}`);
    expect(reportPath("en", "candidate_submission", id, "fee_demanded_from_worker")).toBe(
      `/en/report?type=candidate_submission&submission=${id}&category=fee_demanded_from_worker`,
    );
  });

  it("closes only reports about a candidate or a page with a note", () => {
    expect(["job", "company", "profile", "content", "partner_profile"].filter((type) => closesWithNote(type as "job"))).toEqual(["profile", "content"]);
  });

  it("takes a statement of reasons of 10 to 2,000 characters after trimming", () => {
    expect(reportDecisionInputSchema.safeParse({ id: 1, decision: "hide", reason: `  ${"x".repeat(10)}  ` }).success).toBe(true);
    expect(reportDecisionInputSchema.safeParse({ id: 1, decision: "hide", reason: "x".repeat(2000) }).success).toBe(true);
    expect(fieldErrors(reportDecisionInputSchema.safeParse({ id: 1, decision: "hide", reason: " ".repeat(12) }).error!)).toHaveProperty("reason");
    expect(reportDecisionInputSchema.safeParse({ id: 1, decision: "hide", reason: "x".repeat(2001) }).success).toBe(false);
    expect(reportDecisionInputSchema.safeParse({ id: 1, decision: "unhide", reason: "x".repeat(20) }).success).toBe(false);
  });

  it("writes the reference as the database does", () => {
    expect(reportReference(123)).toBe("R-000123");
    expect(reportReference(1234567)).toBe("R-1234567");
  });
});
