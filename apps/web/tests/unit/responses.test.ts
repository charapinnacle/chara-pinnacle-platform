import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addDocument, countedDocuments, mergePolled, STRANDED_AFTER_MS } from "@/lib/responses/documents";
import { responseDecisionMessages } from "@/lib/i18n/messages/network/response-decisions";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responseRefusalMessages } from "@/lib/i18n/messages/network/response-refusals";
import { workforceResponseMessages } from "@/lib/i18n/messages/network/workforce-response";
import {
  decisionsFor,
  documentsLimitText,
  feeText,
  isLive,
  responseStatuses,
  submissionsOpen,
  versionChangeLines,
  type ResponseVersion,
} from "@/lib/responses/presentation";
import { decisionRefusal, documentRefusalMessage, documentRefusals, responseRefusal, withdrawRefusal } from "@/lib/responses/refusal";
import {
  decisionFormSchema,
  documentFileIssue,
  EXPERIENCE_MAX,
  EXPERIENCE_MIN,
  responseFormSchema,
  toleranceFormSchema,
  toResponseArgs,
  withdrawFormSchema,
  type ResponseFormInput,
} from "@/lib/validation/response";
import { fieldErrors } from "@/lib/validation/sign-up";

const RESPONSE_MESSAGES = responseRefusalMessages("en");
const DECISION_MESSAGES = RESPONSE_MESSAGES.decisions;
const FIELD_MESSAGES = workforceResponseMessages("en");
const EXPERIENCE_TEXT = RESPONSE_MESSAGES.experienceLength(EXPERIENCE_MIN, EXPERIENCE_MAX);

const rpcMock = vi.fn();
const requireOrgRoleMock = vi.hoisted(() => vi.fn());
const releasedMock = vi.hoisted(() => vi.fn());
const promptsMock = vi.hoisted(() => vi.fn());
const countriesMock = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/dal/session", () => ({ requireOrgRole: requireOrgRoleMock, getCurrentUser: vi.fn() }));
vi.mock("@/lib/dal/release", () => ({ isReleased: releasedMock }));
vi.mock("@/lib/dal/usage", () => ({ getUsagePrompts: promptsMock }));
vi.mock("@/lib/dal/reference", () => ({ getCountries: countriesMock }));
vi.mock("@/lib/dal/workforce-offer", () => ({ getPartnerKind: async () => "both" }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ rpc: rpcMock }) }));

const { decideResponse, respondToRequirement, setCapacityTolerance, setResponseSubmissions, updateMyResponse, withdrawMyResponse } = await import(
  "@/lib/actions/responses"
);

const TODAY = "2026-10-17";
const schema = responseFormSchema({ lang: "en", maxCapacity: 100, kind: "both", today: TODAY });
const REQUIREMENT = "3f0c2a8e-7b1d-4c5e-9a2f-6d8b1e4c7a90";
const RESPONSE = "5d6e7f80-9a1b-4c2d-8e3f-4a5b6c7d8e9f";
const PARTNER = { id: "8a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d", slug: "p1", type: "recruitment_company", role: "member", suspended: false };
const refusal = (message: string, details: string | null, code = "P0001") => ({ data: null, error: { message, details, code } });

// The response of FR-O2 AC1.
const valid: ResponseFormInput = {
  capacity: "80",
  availableFrom: "2027-01-10",
  timelineNote: "First 40 workers in January, the rest by March",
  experienceNote: "x".repeat(300),
  feeModel: "fee_per_hire",
  feeAmount: "1500.00",
  feeCurrency: "EUR",
  notes: "n".repeat(200),
  languageCode: "de",
  languageLevel: "B1",
  minExperienceYears: "3",
  certificates: "ISO 9606-1 welders, 3G and 6G",
  feeIncludes: ["trade_test", "flights"],
  guaranteeDays: "90",
  leadTimeWeeks: "16",
  assignmentWeeks: "",
};

function errorsFor(values: Partial<Record<keyof ResponseFormInput, unknown>>, options = schema): Record<string, string> {
  const result = options.safeParse({ ...valid, ...values });
  return result.success ? {} : fieldErrors(result.error);
}

describe("the response form schema (FR-O2 AC2)", () => {
  it("accepts the response of AC1", () => {
    expect(schema.safeParse(valid).success).toBe(true);
  });

  it("takes a whole number of workers of at least 1", () => {
    expect(errorsFor({ capacity: "0" }).capacity).toBe(RESPONSE_MESSAGES.capacityWhole);
    expect(errorsFor({ capacity: "1" }).capacity).toBeUndefined();
    expect(errorsFor({ capacity: "1.5" }).capacity).toBe(RESPONSE_MESSAGES.capacityWhole);
    expect(errorsFor({ capacity: "" }).capacity).toBe("Enter the number of workers you can supply.");
  });

  it("keeps the capacity within the employer's tolerance (AC4), but keeps an unchanged one on edit", () => {
    expect(errorsFor({ capacity: "100" }).capacity).toBeUndefined();
    expect(errorsFor({ capacity: "101" }).capacity).toBe("You can offer at most 100 workers.");
    const tolerant = responseFormSchema({ lang: "en", maxCapacity: 110, kind: "both", today: TODAY });
    expect(errorsFor({ capacity: "110" }, tolerant).capacity).toBeUndefined();
    expect(errorsFor({ capacity: "111" }, tolerant).capacity).toBe("You can offer at most 110 workers.");
    const kept = responseFormSchema({ lang: "en", maxCapacity: 90, kind: "both", today: TODAY, kept: { capacity: 95, availableFrom: "2026-10-01" } });
    expect(errorsFor({ capacity: "95", availableFrom: "2026-10-01" }, kept)).toEqual({});
    expect(errorsFor({ capacity: "96" }, kept).capacity).toBe("You can offer at most 90 workers.");
  });

  it("takes an available date from today to 3 years ahead", () => {
    expect(errorsFor({ availableFrom: "2026-10-16" }).availableFrom).toBe(FIELD_MESSAGES.availableFromPast);
    expect(errorsFor({ availableFrom: TODAY }).availableFrom).toBeUndefined();
    expect(errorsFor({ availableFrom: "2029-10-17" }).availableFrom).toBeUndefined();
    expect(errorsFor({ availableFrom: "2029-10-18" }).availableFrom).toBe(RESPONSE_MESSAGES.availableFromLate);
    expect(errorsFor({ availableFrom: "2026-02-30" }).availableFrom).toBe("Choose a valid date.");
  });

  it("bounds the texts after trimming", () => {
    expect(errorsFor({ timelineNote: "t".repeat(1000) }).timelineNote).toBeUndefined();
    expect(errorsFor({ timelineNote: "t".repeat(1001) }).timelineNote).toBe("The timeline must have 1,000 characters or fewer.");
    expect(errorsFor({ experienceNote: "e".repeat(19) }).experienceNote).toBe(EXPERIENCE_TEXT);
    expect(errorsFor({ experienceNote: "e".repeat(20) }).experienceNote).toBeUndefined();
    expect(errorsFor({ experienceNote: "e".repeat(4000) }).experienceNote).toBeUndefined();
    expect(errorsFor({ experienceNote: "e".repeat(4001) }).experienceNote).toBe(EXPERIENCE_TEXT);
    expect(errorsFor({ experienceNote: " ".repeat(30) }).experienceNote).toBe(EXPERIENCE_TEXT);
    expect(errorsFor({ notes: "n".repeat(2000) }).notes).toBeUndefined();
    expect(errorsFor({ notes: "n".repeat(2001) }).notes).toBe("The notes must have 2,000 characters or fewer.");
    expect(errorsFor({ notes: "line one\nline two\ttab" }).notes).toBeUndefined();
    expect(errorsFor({ notes: "bell\u0007" }).notes).toBe("Remove the special characters.");
  });

  it("refuses a fee model that is not in the list", () => {
    expect(errorsFor({ feeModel: "commission" }).feeModel).toBe(RESPONSE_MESSAGES.feeModelRequired);
    expect(errorsFor({ feeModel: "" }).feeModel).toBe(RESPONSE_MESSAGES.feeModelRequired);
  });

  it("asks for the amount and currency the fee model needs (AC3)", () => {
    expect(errorsFor({ feeAmount: "" }).feeAmount).toBe(FIELD_MESSAGES.amountRequired);
    expect(errorsFor({ feeCurrency: "" }).feeCurrency).toBe(RESPONSE_MESSAGES.currencyRequired);
    expect(errorsFor({ feeAmount: "-1" }).feeAmount).toBeDefined();
    expect(errorsFor({ feeAmount: "10000000" }).feeAmount).toBe("The amount cannot be more than 9,999,999.99.");
    expect(errorsFor({ feeAmount: "15.555" }).feeAmount).toBeDefined();
    expect(errorsFor({ feeModel: "hourly_rate", feeAmount: "18.50", feeCurrency: "usd", assignmentWeeks: "26" })).toEqual({});
    const percent = { feeModel: "percent_first_year_salary", feeCurrency: "" };
    expect(errorsFor({ ...percent, feeAmount: "12.5" })).toEqual({});
    expect(errorsFor({ ...percent, feeAmount: "0" }).feeAmount).toBe(FIELD_MESSAGES.percentRange);
    expect(errorsFor({ ...percent, feeAmount: "100.01" }).feeAmount).toBe(FIELD_MESSAGES.percentRange);
    expect(errorsFor({ feeModel: "on_request", feeAmount: "", feeCurrency: "" })).toEqual({});
  });

  it("maps a payload without status, version or organization_id, and only the fee fields the model has", () => {
    const parsed = schema.parse({ ...valid, status: "selected", version: 9, organization_id: "x" });
    const args = toResponseArgs(parsed);
    expect(args).toEqual({
      p_capacity: 80,
      p_available_from: "2027-01-10",
      p_experience_note: "x".repeat(300),
      p_fee_model: "fee_per_hire",
      p_fee_amount: 1500,
      p_fee_currency: "EUR",
      p_timeline_note: "First 40 workers in January, the rest by March",
      p_notes: "n".repeat(200),
    });
    expect(Object.keys(args).some((key) => /status|version|organization/.test(key))).toBe(false);
    const percent = toResponseArgs(schema.parse({ ...valid, feeModel: "percent_first_year_salary", feeAmount: "12.5", feeCurrency: "EUR" }));
    expect(percent.p_fee_currency).toBeUndefined();
    const request = toResponseArgs(schema.parse({ ...valid, feeModel: "on_request", feeAmount: "5", feeCurrency: "EUR", notes: "", timelineNote: "" }));
    expect([request.p_fee_amount, request.p_fee_currency, request.p_notes, request.p_timeline_note]).toEqual([undefined, undefined, undefined, undefined]);
  });

  it("bounds the withdrawal reason and the tolerance", () => {
    expect(withdrawFormSchema.safeParse({ reason: "r".repeat(500) }).success).toBe(true);
    expect(withdrawFormSchema.safeParse({ reason: "r".repeat(501) }).success).toBe(false);
    expect(toleranceFormSchema.safeParse({ percent: "0" }).success).toBe(true);
    expect(toleranceFormSchema.safeParse({ percent: "100" }).success).toBe(true);
    expect(toleranceFormSchema.safeParse({ percent: "101" }).success).toBe(false);
    expect(toleranceFormSchema.safeParse({ percent: "2.5" }).success).toBe(false);
  });
});

describe("the documents checked before an upload (FR-O2 AC5)", () => {
  const pdf = (size: number, name = "proposal.pdf", type = "application/pdf") => ({ name, size, type });
  it("refuses a sixth file, a file over 15 MB, a non-PDF and a bad name", () => {
    expect(documentFileIssue(pdf(2_000_000), 4, 5, "en")).toBeNull();
    expect(documentFileIssue(pdf(2_000_000), 5, 5, "en")).toBe("You can attach up to five documents.");
    expect(documentFileIssue(pdf(15 * 1024 * 1024), 0, 5, "en")).toBeNull();
    expect(documentFileIssue(pdf(15 * 1024 * 1024 + 1), 0, 5, "en")).toBe(FIELD_MESSAGES.documentTooLarge);
    expect(documentFileIssue(pdf(10, "photo.png", "image/png"), 0, 5, "en")).toBe(FIELD_MESSAGES.documentNotPdf);
    expect(documentFileIssue(pdf(10, `${"a".repeat(117)}.pdf`), 0, 5, "en")).toBe(FIELD_MESSAGES.documentName);
    expect(documentFileIssue(pdf(10, "a.pdf"), 0, 5, "en")).toBeNull();
  });
  it("names the limit the administrator set", () => {
    expect(documentsLimitText(5, "en")).toBe("You can attach up to five documents");
    expect(documentsLimitText(1, "en")).toBe("You can attach one document");
    expect(documentsLimitText(20, "en")).toBe("You can attach up to twenty documents");
  });
});

describe("the refusals of the response functions in words", () => {
  it("puts a refused field at its field", () => {
    expect(responseRefusal({ message: "CHARA_INVALID_INPUT", details: "capacity_above_allowed:100" }, "en")).toEqual({
      kind: "field",
      field: "capacity",
      message: "You can offer at most 100 workers.",
    });
    expect(responseRefusal({ message: "CHARA_INVALID_INPUT", details: "experience_note" }, "en")).toMatchObject({ field: "experienceNote" });
    expect(responseRefusal({ code: "23514", message: "new row violates check constraint" }, "en")).toMatchObject({ field: "feeAmount" });
    expect(responseRefusal({ code: "23503", message: "insert or update violates foreign key" }, "en")).toMatchObject({ field: "feeCurrency" });
    expect(responseRefusal({ message: "CHARA_INVALID_INPUT", details: "something_else" }, "en")).toEqual({ kind: "fault" });
  });

  it("names the missing condition and the states (FR-N2 AC2, AC5, AC10, FR-J2 AC10)", () => {
    expect(responseRefusal({ message: "CHARA_LIMIT_REACHED", details: "job_order_responses_per_month" }, "en")).toEqual({ kind: "limit" });
    expect(responseRefusal({ message: "CHARA_LICENCE_REQUIRED", details: "DE" }, "en")).toEqual({ kind: "licence", country: "DE" });
    expect(responseRefusal({ message: "CHARA_CONSENT_REQUIRED", details: "employer-pays-commitment" }, "en")).toEqual({
      kind: "message",
      message: RESPONSE_MESSAGES.commitment,
    });
    expect(responseRefusal({ message: "CHARA_FEATURE_NOT_IN_PLAN", details: "job_order_access" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.plan });
    expect(responseRefusal({ message: "CHARA_FORBIDDEN", details: "served_country_missing", code: "42501" }, "en")).toMatchObject({
      message: RESPONSE_MESSAGES.conditions,
    });
    expect(responseRefusal({ message: "CHARA_CONFLICT", details: "already_responded" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.alreadyResponded });
    expect(responseRefusal({ message: "CHARA_CONFLICT", details: "stale" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.stale });
    expect(responseRefusal({ message: "CHARA_INVALID_STATE", details: "requirement_not_open" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.notOpen });
    expect(responseRefusal({ message: "CHARA_INVALID_STATE", details: "shortlisted" }, "en")).toMatchObject({
      message: "This response is shortlisted and can no longer be changed. Reload the page.",
    });
    expect(responseRefusal({ message: "CHARA_NOT_FOUND", details: null, code: "P0002" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.notFound });
    expect(responseRefusal({ message: "boom", details: null, code: "XX000" }, "en")).toEqual({ kind: "fault" });
  });

  it("says a document is still being checked (FR-O2 AC5)", () => {
    expect(responseRefusal({ message: "CHARA_DOCUMENT_NOT_SCANNED", details: "scanning" }, "en")).toEqual({
      kind: "message",
      message: "A document is still being checked, try again in a minute.",
      retry: "documents",
    });
    expect(responseRefusal({ message: "CHARA_DOCUMENT_NOT_SCANNED", details: "upload_missing" }, "en")).toMatchObject({
      message: RESPONSE_MESSAGES.uploadMissing,
    });
  });

  it("maps the withdrawal's refusals", () => {
    expect(withdrawRefusal({ message: "CHARA_INVALID_INPUT", details: "p_reason" }, "en")).toEqual({ kind: "field", message: RESPONSE_MESSAGES.atMostCharacters(500) });
    expect(withdrawRefusal({ message: "CHARA_INVALID_STATE", details: "selected" }, "en")).toMatchObject({
      message: "This response is selected and can no longer be withdrawn. Reload the page.",
    });
    expect(withdrawRefusal({ message: "CHARA_NOT_FOUND", details: null, code: "P0002" }, "en")).toMatchObject({ message: RESPONSE_MESSAGES.responseNotFound });
  });

  it("has words for every answer of document-url", () => {
    for (const answer of documentRefusals) expect(documentRefusalMessage(answer, "You can attach up to five documents", "en")).not.toBe("");
    expect(documentRefusalMessage("documents_limit", "You can attach up to five documents", "en")).toBe("You can attach up to five documents.");
  });
});

describe("the response in words", () => {
  it("writes the fee as the partner entered it", () => {
    expect(feeText("fee_per_hire", 1500, "EUR", "en")).toBe("EUR 1,500.00 per hire");
    expect(feeText("percent_first_year_salary", 12.5, null, "en")).toBe("12.5% of first-year salary");
    expect(feeText("hourly_rate", 18.5, "USD", "en")).toBe("USD 18.50 per hour");
    expect(feeText("monthly_rate", 3200, "EUR", "en")).toBe("EUR 3,200.00 per month");
    expect(feeText("on_request", null, null, "en")).toBe("On request");
  });

  it("lists what a version changed (FR-O2 AC9: fee 1500 to 1400 EUR, capacity 80 to 90)", () => {
    const payload = { capacity: 80, availableFrom: "2027-01-10", timelineNote: null, experienceNote: "x", feeModel: "fee_per_hire" as const, feeAmount: 1500, feeCurrency: "EUR", notes: null };
    const first: ResponseVersion = { version: 1, createdAt: "2026-10-17T10:00:00Z", changedFields: [], payload };
    const second: ResponseVersion = {
      version: 2,
      createdAt: "2026-10-18T10:00:00Z",
      changedFields: ["capacity", "fee_amount"],
      payload: { ...payload, capacity: 90, feeAmount: 1400 },
    };
    expect(versionChangeLines(first, undefined, "en")).toEqual([]);
    expect(versionChangeLines(second, first, "en")).toEqual([
      { label: "Workers offered", before: "80 workers", after: "90 workers" },
      { label: "Fee", before: "EUR 1,500.00 per hire", after: "EUR 1,400.00 per hire" },
    ]);
  });

  it("allows change and withdrawal only until the employer decides", () => {
    expect(responseStatuses.filter(isLive)).toEqual(["submitted", "updated"]);
    expect(Object.keys(responseLabels("en").partnerStatus).sort()).toEqual([...responseStatuses].sort());
  });
});

// The current response of the edits below: sent on 1 October 2026 with an available date that is now in the past.
const stored = {
  id: RESPONSE, requirement_id: REQUIREMENT, invitation_id: null, status: "submitted", version: 1, capacity: 80,
  available_from: "2026-10-01", timeline_note: null, experience_note: "x".repeat(300), fee_model: "fee_per_hire",
  fee_amount: 1500, fee_currency: "EUR", notes: null, created_at: "2026-10-01T10:00:00Z", updated_at: "2026-10-01T10:00:00Z",
  decided_at: null, decision_note: null, submissions_allowed: false, withdrawn_at: null, withdrawal_reason: null, updated_unseen: null,
  requirement_status: "open", title: "Iceland, 100 Welders", country_code: "IS", workers_needed: 100, max_capacity: 90,
  employer_name: null, partner_name: null, partner_slug: null,
};

// The answer of each function by name, the current response for get_response.
function answers(byName: Record<string, unknown>) {
  rpcMock.mockImplementation(async (name: string) =>
    name === "get_response" ? { data: [stored], error: null } : (byName[name] ?? (name === "set_response_terms" ? { data: null, error: null } : undefined)),
  );
}

describe("the response actions", () => {
  // The day of the requests is fixed, so the dates of the form stay ahead of it whenever the tests run.
  afterEach(() => {
    vi.useRealTimers();
  });
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(`${TODAY}T12:00:00Z`));
    rpcMock.mockReset();
    promptsMock.mockReset();
    releasedMock.mockResolvedValue(true);
    requireOrgRoleMock.mockResolvedValue({ user: { id: "u" }, organization: PARTNER });
    countriesMock.mockResolvedValue([{ code: "DE", name: "Germany" }]);
  });

  it("sends the parsed proposal and answers the response id", async () => {
    rpcMock.mockResolvedValue({ data: RESPONSE, error: null });
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ responseId: RESPONSE });
    expect(rpcMock).toHaveBeenCalledWith("respond_to_invitation", expect.objectContaining({ p_org: PARTNER.id, p_requirement: REQUIREMENT, p_capacity: 80 }));
  });

  it("returns field errors without calling the database", async () => {
    const result = await respondToRequirement("p1", REQUIREMENT, { ...valid, experienceNote: "", capacity: "0" });
    expect(result.errors).toMatchObject({ capacity: RESPONSE_MESSAGES.capacityWhole, experienceNote: EXPERIENCE_TEXT });
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("answers the monthly limit with the upgrade prompt and a licence with the country's name", async () => {
    const prompt = { limitKey: "job_order_responses_per_month", used: 10, limit: 10, resetsAt: null, planName: "Partner", comparison: null };
    promptsMock.mockResolvedValue({ job_order_responses_per_month: prompt });
    rpcMock.mockResolvedValue(refusal("CHARA_LIMIT_REACHED", "job_order_responses_per_month"));
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ limitReached: prompt });
    rpcMock.mockResolvedValue(refusal("CHARA_LICENCE_REQUIRED", "DE"));
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ message: "A licence for Germany is required to respond to this job order." });
  });

  it("refuses everything while release 2b is off", async () => {
    releasedMock.mockResolvedValue(false);
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ message: RESPONSE_MESSAGES.releaseOff });
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("keeps the form when a document is not ready, revalidating nothing", async () => {
    const { revalidatePath } = await import("next/cache");
    vi.mocked(revalidatePath).mockClear();
    rpcMock.mockResolvedValue(refusal("CHARA_DOCUMENT_NOT_SCANNED", "upload_missing"));
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ message: RESPONSE_MESSAGES.uploadMissing, retry: "documents" });
    answers({ update_response: refusal("CHARA_DOCUMENT_NOT_SCANNED", null) });
    expect(await updateMyResponse("p1", { responseId: RESPONSE, expectedVersion: 1 }, valid)).toEqual({ message: RESPONSE_MESSAGES.scanning, retry: "documents" });
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("sends the expected version with an edit and says when it is stale", async () => {
    answers({ update_response: refusal("CHARA_CONFLICT", "stale") });
    expect(await updateMyResponse("p1", { responseId: RESPONSE, expectedVersion: 1 }, valid)).toEqual({ message: RESPONSE_MESSAGES.stale, retry: "stale" });
    expect(rpcMock).toHaveBeenCalledWith("update_response", expect.objectContaining({ p_response: RESPONSE, p_expected_version: 1 }));
  });

  it("saves the skills and fee terms beside the response, and says so when only they fail", async () => {
    rpcMock.mockResolvedValue({ data: RESPONSE, error: null });
    expect(await respondToRequirement("p1", REQUIREMENT, valid)).toEqual({ responseId: RESPONSE });
    expect(rpcMock).toHaveBeenCalledWith("set_response_terms", {
      p_org: PARTNER.id,
      p_response: RESPONSE,
      p_language_code: "de",
      p_language_level: "B1",
      p_min_experience_years: 3,
      p_certificates: "ISO 9606-1 welders, 3G and 6G",
      p_fee_includes: ["trade_test", "flights"],
      p_guarantee_days: 90,
      p_lead_time_weeks: 16,
    });
    rpcMock.mockImplementation(async (name: string) =>
      name === "set_response_terms" ? { data: null, error: { message: "CHARA_INVALID_INPUT", details: "response_terms", code: "P0001" } } : { data: RESPONSE, error: null },
    );
    const result = await respondToRequirement("p1", REQUIREMENT, valid);
    expect(result.responseId, "the response itself is saved").toBe(RESPONSE);
    expect(result.termsMessage).toContain("the skills and fee terms were not");
  });

  it("keeps the stored date that is now in the past when only the notes change", async () => {
    answers({ update_response: { data: 2, error: null } });
    const edit = { ...valid, capacity: "80", availableFrom: "2026-10-01", notes: "Only the notes change." };
    expect(await updateMyResponse("p1", { responseId: RESPONSE, expectedVersion: 1 }, edit)).toEqual({ responseId: RESPONSE });
    expect(rpcMock).toHaveBeenCalledWith("update_response", expect.objectContaining({ p_available_from: "2026-10-01", p_notes: "Only the notes change." }));
    rpcMock.mockClear();
    expect((await updateMyResponse("p1", { responseId: RESPONSE, expectedVersion: 1 }, { ...edit, availableFrom: "2026-10-02" })).errors).toEqual({
      availableFrom: FIELD_MESSAGES.availableFromPast,
    });
    expect(rpcMock).not.toHaveBeenCalledWith("update_response", expect.anything());
  });

  it("checks the date against the day of the request, not the day the module was loaded", async () => {
    rpcMock.mockResolvedValue({ data: RESPONSE, error: null });
    expect((await respondToRequirement("p1", REQUIREMENT, { ...valid, availableFrom: TODAY })).responseId).toBe(RESPONSE);
    vi.setSystemTime(new Date("2026-10-18T12:00:00Z"));
    expect((await respondToRequirement("p1", REQUIREMENT, { ...valid, availableFrom: TODAY })).errors).toEqual({ availableFrom: FIELD_MESSAGES.availableFromPast });
  });

  it("withdraws with the reason, or without one when it is empty", async () => {
    rpcMock.mockResolvedValue({ data: "withdrawn", error: null });
    expect(await withdrawMyResponse("p1", RESPONSE, { reason: "  Capacity no longer available  " })).toEqual({ done: true });
    expect(rpcMock).toHaveBeenLastCalledWith("withdraw_response", { p_org: PARTNER.id, p_response: RESPONSE, p_reason: "Capacity no longer available" });
    await withdrawMyResponse("p1", RESPONSE, { reason: "" });
    expect(rpcMock).toHaveBeenLastCalledWith("withdraw_response", { p_org: PARTNER.id, p_response: RESPONSE, p_reason: undefined });
  });

  it("sets the capacity tolerance for an owner or admin", async () => {
    requireOrgRoleMock.mockResolvedValue({ user: { id: "u" }, organization: { ...PARTNER, type: "employer", role: "owner" } });
    rpcMock.mockResolvedValue({ data: true, error: null });
    expect(await setCapacityTolerance("acme", REQUIREMENT, { percent: "10" })).toEqual({ changed: true });
    expect(rpcMock).toHaveBeenCalledWith("set_requirement_capacity_tolerance", { p_org: PARTNER.id, p_requirement: REQUIREMENT, p_percent: 10 });
    expect(await setCapacityTolerance("acme", REQUIREMENT, { percent: "101" })).toMatchObject({ errors: { percent: expect.any(String) } });
  });

  it("decides a response with the trimmed note, or none when it is empty (FR-O3 AC3, AC5)", async () => {
    const owner = { ...PARTNER, type: "employer", role: "owner" };
    requireOrgRoleMock.mockResolvedValue({ user: { id: "u" }, organization: owner });
    rpcMock.mockResolvedValue({ data: "declined", error: null });
    const target = { requirementId: REQUIREMENT, responseId: RESPONSE };
    expect(await decideResponse("acme", target, "declined", { note: "  Fee above budget " })).toEqual({ done: true });
    expect(rpcMock).toHaveBeenLastCalledWith("decide_response", {
      p_org: owner.id,
      p_response: RESPONSE,
      p_decision: "declined",
      p_note: "Fee above budget",
    });
    expect(requireOrgRoleMock).toHaveBeenLastCalledWith("en", "acme", "admin", { hideFromOutsiders: true });
    await decideResponse("acme", target, "shortlisted", { note: "" });
    expect(rpcMock).toHaveBeenLastCalledWith("decide_response", expect.objectContaining({ p_decision: "shortlisted", p_note: undefined }));
  });

  it("refuses a long note and an unknown decision without calling the database", async () => {
    const target = { requirementId: REQUIREMENT, responseId: RESPONSE };
    expect((await decideResponse("acme", target, "declined", { note: "x".repeat(1001) })).errors).toEqual({
      note: "The note must have 1,000 characters or fewer.",
    });
    expect(await decideResponse("acme", target, "withdrawn" as never, { note: "" })).toMatchObject({ message: expect.any(String) });
    expect(await decideResponse("acme", { ...target, responseId: "abc" }, "selected", { note: "" })).toMatchObject({ message: expect.any(String) });
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("says why a decision was refused (FR-O3 AC3, AC9)", async () => {
    const target = { requirementId: REQUIREMENT, responseId: RESPONSE };
    rpcMock.mockResolvedValue(refusal("CHARA_INVALID_TRANSITION", "selected to declined"));
    expect(await decideResponse("acme", target, "declined", { note: "" })).toEqual({ message: DECISION_MESSAGES.decided });
    rpcMock.mockResolvedValue(refusal("CHARA_INVALID_STATE", "requirement_not_open"));
    expect(await decideResponse("acme", target, "selected", { note: "" })).toEqual({ message: DECISION_MESSAGES.notOpen });
    rpcMock.mockResolvedValue(refusal("CHARA_INVALID_INPUT", "p_note"));
    expect(await decideResponse("acme", target, "selected", { note: "ok" })).toEqual({ errors: { note: RESPONSE_MESSAGES.atMostCharacters(1000) } });
    releasedMock.mockResolvedValue(false);
    expect(await decideResponse("acme", target, "selected", { note: "" })).toEqual({ message: RESPONSE_MESSAGES.releaseOff });
  });

  it("opens and closes candidate submissions for a shortlisted partner (FR-O3 AC8)", async () => {
    const target = { requirementId: REQUIREMENT, responseId: RESPONSE };
    rpcMock.mockResolvedValue({ data: true, error: null });
    expect(await setResponseSubmissions("acme", target, true)).toEqual({ done: true });
    expect(rpcMock).toHaveBeenLastCalledWith("set_submissions_allowed", { p_org: PARTNER.id, p_response: RESPONSE, p_allowed: true });
    rpcMock.mockResolvedValue(refusal("CHARA_INVALID_STATE", "declined"));
    expect(await setResponseSubmissions("acme", target, true)).toEqual({ message: DECISION_MESSAGES.notShortlisted });
  });
});

describe("the decisions on a response (FR-O3)", () => {
  it("offers the moves of decide_response: all three while live, selected or declined once shortlisted, none after (AC3)", () => {
    expect(Object.fromEntries(responseStatuses.map((status) => [status, decisionsFor(status)]))).toEqual({
      submitted: ["shortlisted", "selected", "declined"],
      updated: ["shortlisted", "selected", "declined"],
      shortlisted: ["selected", "declined"],
      selected: [],
      declined: [],
      withdrawn: [],
    });
    expect(Object.values(responseDecisionMessages("en").verbs)).toEqual(["Shortlist", "Select", "Decline"]);
  });

  it("opens submissions on a selection, and on a shortlist only when allowed (AC8)", () => {
    expect(submissionsOpen("selected", false)).toBe(true);
    expect(submissionsOpen("shortlisted", false)).toBe(false);
    expect(submissionsOpen("shortlisted", true)).toBe(true);
    expect(submissionsOpen("declined", true)).toBe(false);
  });

  it("bounds the note to 1,000 characters after trimming, without control characters (AC5)", () => {
    expect(decisionFormSchema.safeParse({ note: ` ${"x".repeat(1000)} ` }).success).toBe(true);
    expect(decisionFormSchema.safeParse({ note: "" }).success).toBe(true);
    expect(decisionFormSchema.safeParse({ note: "x".repeat(1001) }).success).toBe(false);
    expect(decisionFormSchema.safeParse({ note: "Fee\u0007" }).success).toBe(false);
  });

  it("maps the refusals of the decision functions", () => {
    expect(decisionRefusal({ message: "CHARA_FORBIDDEN", details: "aal2_required" }, "en")).toEqual({ kind: "message", message: DECISION_MESSAGES.notAllowed });
    expect(decisionRefusal({ message: "CHARA_FORBIDDEN", details: null }, "en")).toEqual({ kind: "message", message: DECISION_MESSAGES.notAllowed });
    expect(decisionRefusal({ message: "CHARA_FORBIDDEN", details: "organization_suspended" }, "en")).toEqual({
      kind: "message",
      message: RESPONSE_MESSAGES.suspended,
    });
    expect(decisionRefusal({ message: "CHARA_FORBIDDEN", details: "release_off" }, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.releaseOff });
    expect(decisionRefusal({ message: "CHARA_FORBIDDEN", details: "employer_only" }, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.notAllowed });
    expect(decisionRefusal({ message: "CHARA_NOT_FOUND", code: "P0002" }, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.responseNotFound });
    expect(decisionRefusal({ message: "CHARA_RATE_LIMITED" }, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.tooManyChanges });
    expect(decisionRefusal({ message: "boom" }, "en")).toEqual({ kind: "fault" });
  });
});

describe("the documents while files are sent and scanned (FR-O2 AC5)", () => {
  const row = (id: string, scanStatus = "pending", createdAt = "2026-10-17T12:00:00Z") => ({ id, scanStatus, createdAt });
  const now = Date.parse("2026-10-17T12:05:00Z");

  it("leaves out of a poll the rows whose upload is still running, and each row once", () => {
    expect(mergePolled([row("a"), row("b"), row("a")], new Set(["b"]))).toEqual([row("a")]);
  });

  it("adds a settled upload once, whether the poll brought its row or not", () => {
    const scanned = row("a", "skipped");
    expect(addDocument([scanned], row("a"))).toEqual([scanned]);
    expect(addDocument([scanned], row("b"))).toEqual([scanned, row("b")]);
  });

  it("counts each file once, without rejected or stranded ones", () => {
    const old = new Date(now - STRANDED_AFTER_MS - 1).toISOString();
    const documents = [row("a"), row("b", "rejected"), row("c", "pending", old), row("d", "clean", old)];
    expect(countedDocuments(documents, [], now)).toBe(2);
    expect(countedDocuments(documents, [{ documentId: "a" }, { documentId: "e" }, { documentId: null }], now)).toBe(4);
  });
});

describe("a response hidden by moderation (V57)", () => {
  it("is neither changed nor withdrawn, and says why", () => {
    const hidden = { message: "CHARA_INVALID_STATE", details: "hidden" };
    expect(responseRefusal(hidden, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.hidden });
    expect(withdrawRefusal(hidden, "en")).toEqual({ kind: "message", message: RESPONSE_MESSAGES.hidden });
    expect(RESPONSE_MESSAGES.hidden).toContain("how to appeal");
  });
});
