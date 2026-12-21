import { AuthApiError, AuthWeakPasswordError } from "@supabase/supabase-js";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { LegalDocumentSummary } from "@/lib/validation/consents";

const redirectMock = vi.hoisted(() =>
  vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`);
  }),
);
const signUpMock = vi.fn();
const resendMock = vi.fn();
const verifyOtpMock = vi.fn();
const rpcMock = vi.fn();
const proofMock = vi.hoisted(() => vi.fn());
const documentsMock = vi.hoisted(() => vi.fn());
const throttledMock = vi.hoisted(() => vi.fn());
const rememberMock = vi.hoisted(() => vi.fn());
const rememberEmailMock = vi.hoisted(() => vi.fn());
const forgetEmailMock = vi.hoisted(() => vi.fn());
const resendPendingMock = vi.hoisted(() => vi.fn());
const offerEmailMock = vi.hoisted(() => vi.fn());
const releasedMock = vi.hoisted(() => vi.fn());
const previewMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));
vi.mock("@/lib/i18n/lang-cookie", () => ({ rememberLang: async () => undefined, rememberedLang: async () => "en" }));
vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ redirect: redirectMock }));
vi.mock("@/lib/dal/legal", () => ({ getSignupDocuments: documentsMock }));
vi.mock("@/lib/dal/rate-limit", () => ({ isThrottled: throttledMock, visitorProof: proofMock }));
vi.mock("@/lib/dal/release", () => ({ isReleased: releasedMock }));
vi.mock("@/lib/dal/team", () => ({ getInvitationPreview: previewMock }));
vi.mock("@/lib/invitation-cookie", () => ({ INVITATION_METADATA: "invitation", rememberInvitation: rememberMock }));
vi.mock("@/lib/pending-email", () => ({
  rememberPendingEmail: rememberEmailMock,
  forgetPendingEmail: forgetEmailMock,
  resendPending: resendPendingMock,
  offerPendingEmailAgain: offerEmailMock,
}));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { signUp: signUpMock, resend: resendMock, verifyOtp: verifyOtpMock },
    rpc: rpcMock,
  }),
}));

const { changeSignupAddress, confirmEmail, resendConfirmation, resendSignupEmail, signUp } = await import("@/lib/actions/auth");

const documents: LegalDocumentSummary[] = ["terms-of-service", "worker-terms", "age-18-plus"].map(
  (slug) => ({
    slug,
    title: `Title of ${slug}`,
    version: 2,
    publishedAt: "2026-10-01T00:00:00Z",
    changeSummary: "Changed.",
  }),
);
const consents = documents.map(({ slug, version }) => ({ purpose: slug, version }));
const input = {
  kind: "worker" as const,
  email: "  Ana@Example.COM ",
  password: "correct horse battery",
  consents,
};

beforeEach(() => {
  vi.clearAllMocks();
  documentsMock.mockResolvedValue(documents);
  throttledMock.mockResolvedValue(false);
  signUpMock.mockResolvedValue({ data: { user: { identities: [{ id: "i" }] }, session: null }, error: null });
  proofMock.mockResolvedValue({ key: "k".repeat(64), proof: "p".repeat(64) });
  rpcMock.mockResolvedValue({ data: null, error: null });
  releasedMock.mockResolvedValue(true);
  previewMock.mockResolvedValue(null);
});

describe("signUp action with an invitation", () => {
  const token = "A".repeat(43);
  const employer = { ...input, kind: "company" as const };

  it("keeps the invitation link for onboarding when an employer registers from it", async () => {
    await expect(signUp(employer, token)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(rememberMock).toHaveBeenCalledWith(token);
    expect(signUpMock).toHaveBeenCalledWith(expect.objectContaining({ options: { data: expect.objectContaining({ invitation: token }) } }));
  });

  it("FR-J1: carries the type of the inviting recruitment company into the intended organisation type", async () => {
    previewMock.mockResolvedValue({ organizationType: "recruitment_company", email: "ana@example.com" });
    await expect(signUp({ ...input, kind: "recruitment_company" }, token)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(previewMock).toHaveBeenCalledWith(token);
    expect(signUpMock).toHaveBeenCalledWith(
      expect.objectContaining({
        options: { data: expect.objectContaining({ intended_account_kind: "company", intended_organization_type: "recruitment_company" }) },
      }),
    );
    expect(rememberMock).toHaveBeenCalledWith(token);
  });

  it.each([
    ["staffing_company", "company"],
    ["staffing_company", "recruitment_company"],
    ["employer", "staffing_company"],
    ["employer", "worker"],
  ] as const)("FR-J1: refuses an account of another type than the inviting %s (%s) before calling Auth", async (type, kind) => {
    previewMock.mockResolvedValue({ organizationType: type, email: "ana@example.com" });
    await expect(signUp({ ...input, kind }, token)).resolves.toEqual({ message: expect.any(String) });
    expect(signUpMock).not.toHaveBeenCalled();
    expect(rememberMock).not.toHaveBeenCalled();
  });

  it("keeps nothing for a worker, for a token of the wrong shape or when Auth refuses", async () => {
    await expect(signUp(input, token)).rejects.toThrow("REDIRECT");
    await expect(signUp(employer, "short")).rejects.toThrow("REDIRECT");
    await expect(signUp(employer)).rejects.toThrow("REDIRECT");
    signUpMock.mockResolvedValue({ data: { user: null, session: null }, error: new AuthApiError("Boom", 500, "unexpected_failure") });
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expect(signUp(employer, token)).resolves.toMatchObject({ message: expect.any(String) });
    expect(rememberMock).not.toHaveBeenCalled();
  });
});

describe("signUp action for a recruitment or staffing company (FR-J1)", () => {
  it.each(["recruitment_company", "staffing_company"] as const)(
    "stores %s as the intended organisation type of a company account, with the documents of that type",
    async (type) => {
      await expect(signUp({ ...input, kind: type })).rejects.toThrow("REDIRECT:/en/verify-email");
      expect(releasedMock).toHaveBeenCalledWith("release_partner_directories");
      expect(documentsMock).toHaveBeenCalledWith("company", type);
      expect(signUpMock).toHaveBeenCalledWith({
        email: "ana@example.com",
        password: input.password,
        options: {
          data: { intended_account_kind: "company", intended_organization_type: type, pending_consents: consents },
        },
      });
    },
  );

  it("refuses a partner type while release 2a is off, before reading the documents or calling Auth", async () => {
    releasedMock.mockResolvedValue(false);
    await expect(signUp({ ...input, kind: "staffing_company" })).resolves.toEqual({
      message: expect.any(String),
    });
    expect(documentsMock).not.toHaveBeenCalled();
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("keeps no invitation for a partner sign-up from a link that no longer shows an invitation", async () => {
    await expect(signUp({ ...input, kind: "recruitment_company" }, "A".repeat(43))).rejects.toThrow("REDIRECT");
    expect(rememberMock).not.toHaveBeenCalled();
  });

  it("reads no release switch for a worker or an employer", async () => {
    await expect(signUp(input)).rejects.toThrow("REDIRECT");
    await expect(signUp({ ...input, kind: "company" })).rejects.toThrow("REDIRECT");
    expect(releasedMock).not.toHaveBeenCalled();
    expect(documentsMock).toHaveBeenCalledWith("worker", undefined);
  });
});

describe("signUp action", () => {
  it("sends only the intended kind and the pending consents as metadata, then goes to verify-email", async () => {
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(signUpMock).toHaveBeenCalledWith({
      email: "ana@example.com",
      password: input.password,
      options: {
        data: { intended_account_kind: "worker", pending_consents: consents },
      },
    });
  });

  it("keeps the normalised address for the check-your-email page before it redirects there", async () => {
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(rememberEmailMock).toHaveBeenCalledWith("signup", "ana@example.com");
    expect(rememberEmailMock.mock.invocationCallOrder[0]).toBeLessThan(redirectMock.mock.invocationCallOrder[0]);
  });

  it("keeps nothing when the form is refused, the visitor is over the limit or Auth fails", async () => {
    await signUp({ ...input, email: "nope" });
    throttledMock.mockResolvedValueOnce(true);
    await signUp(input);
    signUpMock.mockResolvedValue({ data: { user: null, session: null }, error: new AuthApiError("limit", 429, "over_request_rate_limit") });
    await signUp(input);
    expect(rememberEmailMock).not.toHaveBeenCalled();
  });

  it("refuses invalid input with field messages and never echoes the password or calls Auth", async () => {
    const result = await signUp({ ...input, password: "short-pass" });
    expect(result).toEqual({
      errors: { password: "Password must be at least 12 characters." },
    });
    expect(JSON.stringify(result)).not.toContain("short-pass");
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("refuses a direct call without a consent or the age attestation and creates no account", async () => {
    const result = await signUp({
      ...input,
      consents: consents.filter(({ purpose }) => purpose !== "age-18-plus"),
    });
    expect(result).toEqual({ errors: { agreed: "Confirm that you are 18 or older to create an account." } });
    const privacy = await signUp({
      ...input,
      consents: consents.filter(({ purpose }) => purpose !== "terms-of-service"),
    });
    expect(privacy).toEqual({ errors: { agreed: "Accept the Title of terms-of-service to continue." } });
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("refuses a consent for a version other than the current one", async () => {
    const result = await signUp({
      ...input,
      consents: consents.map((entry) => ({ ...entry, version: 1 })),
    });
    expect(result).toEqual({ errors: { agreed: "A legal document has changed. Reload the page to see the current version." } });
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("asks for a reload when a submitted version has been superseded, even with another entry missing", async () => {
    const result = await signUp({
      ...input,
      consents: consents
        .filter(({ purpose }) => purpose !== "worker-terms")
        .map((entry) => (entry.purpose === "terms-of-service" ? { ...entry, version: 1 } : entry)),
    });
    expect(result?.errors).toEqual({ agreed: "A legal document has changed. Reload the page to see the current version." });
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("maps a breached password to its message on the password field", async () => {
    signUpMock.mockResolvedValue({
      data: {},
      error: new AuthWeakPasswordError("Password is known to be weak", 422, ["pwned"]),
    });
    expect(await signUp(input)).toEqual({
      errors: {
        password: "This password has appeared in a data breach. Choose another one.",
      },
    });
  });

  it("answers the per-address minimum interval of a waiting account like a new sign-up and mails nothing more", async () => {
    const error = new AuthApiError("For security purposes, you can only request this after 59 seconds.", 429, "over_email_send_rate_limit");
    signUpMock.mockResolvedValue({ data: { user: null, session: null }, error });
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(rememberEmailMock).toHaveBeenCalledWith("signup", "ana@example.com");
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it.each([
    ["user_already_exists (phone confirmations off)", { data: { user: null, session: null }, error: new AuthApiError("User already registered", 422, "user_already_exists") }],
    ["a user without identities (Auth's obfuscated answer)", { data: { user: { identities: [] }, session: null }, error: null }],
  ])("D89: answers a confirmed account signalled by %s like a new sign-up and asks the database to mail its owner", async (_label, answer) => {
    signUpMock.mockResolvedValue(answer);
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(rememberEmailMock).toHaveBeenCalledWith("signup", "ana@example.com");
    expect(proofMock).toHaveBeenCalledWith("account_exists");
    expect(rpcMock).toHaveBeenCalledWith("notify_existing_account", {
      p_email: "ana@example.com",
      p_key: "k".repeat(64),
      p_proof: "p".repeat(64),
    });
  });

  it("D89: asks for no account email after the sign-up of a new address", async () => {
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("D89: a failed account email is logged as a fault with a reference, without the address, and the visitor sees the same page", async () => {
    signUpMock.mockResolvedValue({ data: { user: { identities: [] }, session: null }, error: null });
    rpcMock.mockResolvedValue({ data: null, error: { code: "P0001", message: "CHARA_SETTING_MISSING", details: "x" } });
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expect(signUp(input)).rejects.toThrow("REDIRECT:/en/verify-email");
    expect(log).toHaveBeenCalledWith("Existing-account email failed", {
      reference: expect.stringMatching(/^[0-9A-F]{8}$/),
      code: "P0001",
      message: "CHARA_SETTING_MISSING",
      detail: "x",
    });
    expect(JSON.stringify(log.mock.calls)).not.toContain("ana@example.com");
  });

  it.each([
    ["the Auth request limit", new AuthApiError("limit", 429, "over_request_rate_limit")],
    ["the hourly email cap", new AuthApiError("email rate limit exceeded", 429, "over_email_send_rate_limit")],
  ])("tells the visitor about %s", async (_label, error) => {
    signUpMock.mockResolvedValue({ data: {}, error });
    expect(await signUp(input)).toEqual({
      message: "Too many attempts. Try again in a few minutes.",
    });
  });

  it("counts the attempt as a sign-up before Auth is called", async () => {
    await expect(signUp(input)).rejects.toThrow("REDIRECT:");
    expect(throttledMock).toHaveBeenCalledWith("signup");
    expect(throttledMock.mock.invocationCallOrder[0]).toBeLessThan(signUpMock.mock.invocationCallOrder[0]);
  });

  it("refuses an attempt over the visitor's limit with the rate-limit message and never calls Auth", async () => {
    throttledMock.mockResolvedValue(true);
    expect(await signUp(input)).toEqual({ message: "Too many attempts. Try again in a few minutes." });
    expect(signUpMock).not.toHaveBeenCalled();
  });

  it("does not count a form that is refused before any Auth call", async () => {
    await signUp({ ...input, email: "nope" });
    await signUp({ ...input, consents: [] });
    expect(throttledMock).not.toHaveBeenCalled();
  });

  it("returns a generic message for any other failure without internals and logs only its code and status", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    signUpMock.mockResolvedValue({
      data: {},
      error: new AuthApiError("Database error saving new user", 500, "unexpected_failure"),
    });
    const result = await signUp(input);
    expect(result).toEqual({ message: "We could not complete this request. Try again." });
    expect(logged).toHaveBeenCalledWith("Sign-up failed", { code: "unexpected_failure", status: 500 });
    expect(JSON.stringify(logged.mock.calls)).not.toContain("example.com");
    logged.mockRestore();
  });

  it("FR-I1 AC11: says in plain words that the confirmation email could not be sent, without redirecting, naming the provider or logging the password", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    signUpMock.mockResolvedValue({
      data: {},
      error: new AuthApiError("Error sending confirmation email", 500, "unexpected_failure"),
    });
    const result = await signUp(input);
    expect(result).toEqual({
      message: "We could not send the confirmation email. Your account was not created. Try again in a few minutes.",
    });
    expect(redirectMock).not.toHaveBeenCalled();
    expect(JSON.stringify(result)).not.toMatch(/resend|smtp|unexpected_failure|stack/i);
    expect(logged).toHaveBeenCalledWith("Sign-up failed", { code: "unexpected_failure", status: 500 });
    expect(JSON.stringify(logged.mock.calls)).not.toContain(input.password);
    expect(JSON.stringify(logged.mock.calls)).not.toContain("example.com");
    logged.mockRestore();
  });

  it("FR-I1 AC11: another internal error of Auth keeps the generic message", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    signUpMock.mockResolvedValue({
      data: {},
      error: new AuthApiError("Error sending confirmation email", 502, "unexpected_failure"),
    });
    expect(await signUp(input)).toEqual({ message: "We could not complete this request. Try again." });
    logged.mockRestore();
  });
});

describe("resendConfirmation action", () => {
  it("answers alike for every address and throttle outcome", async () => {
    resendMock.mockResolvedValueOnce({ data: {}, error: null });
    resendMock.mockResolvedValueOnce({
      data: {},
      error: new AuthApiError("For security purposes, you can only request this after 59 seconds.", 429, "over_email_send_rate_limit"),
    });
    resendMock.mockResolvedValueOnce({
      data: {},
      error: new AuthApiError("gone", 400, "user_not_found"),
    });
    for (const email of ["a@example.test", "b@example.test", "c@example.test"]) {
      expect(await resendConfirmation({ email })).toEqual({ sent: true });
    }
    expect(resendMock).toHaveBeenCalledWith({ type: "signup", email: "a@example.test" });
  });

  it("refuses an invalid address without calling Auth", async () => {
    const result = await resendConfirmation({ email: "nope" });
    expect(result.errors?.email).toBe("Enter a valid email address.");
    expect(resendMock).not.toHaveBeenCalled();
    expect(throttledMock).not.toHaveBeenCalled();
  });

  it("counts the attempt as a resend before Auth is called", async () => {
    resendMock.mockResolvedValue({ data: {}, error: null });
    await resendConfirmation({ email: "a@example.test" });
    expect(throttledMock).toHaveBeenCalledWith("resend");
    expect(throttledMock.mock.invocationCallOrder[0]).toBeLessThan(resendMock.mock.invocationCallOrder[0]);
  });

  it("refuses an attempt over the visitor's limit with the rate-limit message and sends nothing", async () => {
    throttledMock.mockResolvedValue(true);
    expect(await resendConfirmation({ email: "a@example.test" })).toEqual({ message: "Too many attempts. Try again in a few minutes." });
    expect(resendMock).not.toHaveBeenCalled();
  });

  it.each([
    ["the Auth request limit", new AuthApiError("limit", 429, "over_request_rate_limit")],
    ["the hourly email cap", new AuthApiError("email rate limit exceeded", 429, "over_email_send_rate_limit")],
  ])("reports %s", async (_label, error) => {
    resendMock.mockResolvedValue({ data: {}, error });
    expect(await resendConfirmation({ email: "a@example.test" })).toEqual({
      message: "Too many attempts. Try again in a few minutes.",
    });
  });
});

describe("resendSignupEmail action", () => {
  it("resends through the shared routine to the address it is given, as a sign-up confirmation under the resend limit", async () => {
    resendMock.mockResolvedValue({ data: {}, error: null });
    resendPendingMock.mockImplementation(async (_purpose, _action, _path, send: (email: string) => Promise<unknown>) => {
      expect(await send("ana@example.test")).toBeNull();
      return { cooldown: 60, sent: true };
    });
    expect(await resendSignupEmail()).toEqual({ cooldown: 60, sent: true });
    expect(resendPendingMock).toHaveBeenCalledWith("signup", "resend", "/verify-email", expect.any(Function));
    expect(resendMock).toHaveBeenCalledWith({ type: "signup", email: "ana@example.test" });
    expect(rpcMock).toHaveBeenCalledWith("notify_existing_account", expect.objectContaining({ p_email: "ana@example.test" }));
  });
});

describe("changeSignupAddress action", () => {
  it("offers the address for the form for a minute, then goes to the sign-up form without the address in the URL", async () => {
    await expect(changeSignupAddress()).rejects.toThrow("REDIRECT:/en/signup");
    expect(offerEmailMock).toHaveBeenCalledWith("signup");
  });
});

describe("confirmEmail action", () => {
  function form(tokenHash: string | null): FormData {
    const data = new FormData();
    if (tokenHash !== null) data.set("token_hash", tokenHash);
    return data;
  }

  it("verifies the token on submit and goes to onboarding", async () => {
    verifyOtpMock.mockResolvedValue({ data: {}, error: null });
    await expect(confirmEmail(form("abc_DEF-123"))).rejects.toThrow("REDIRECT:/en/onboarding");
    expect(verifyOtpMock).toHaveBeenCalledWith({ type: "signup", token_hash: "abc_DEF-123" });
    expect(forgetEmailMock).toHaveBeenCalledOnce();
  });

  it("sends a used or expired token to the invalid-link page", async () => {
    verifyOtpMock.mockResolvedValue({
      data: {},
      error: new AuthApiError("Email link is invalid or has expired", 403, "otp_expired"),
    });
    await expect(confirmEmail(form("abc"))).rejects.toThrow("REDIRECT:/en/verify-email?error=invalid_link");
    expect(forgetEmailMock).not.toHaveBeenCalled();
  });

  it.each([[null], [""], ["a b"], ["<script>"], ["x".repeat(201)]])(
    "never calls Auth for the token %j",
    async (token) => {
      await expect(confirmEmail(form(token))).rejects.toThrow("REDIRECT:/en/verify-email?error=invalid_link");
      expect(verifyOtpMock).not.toHaveBeenCalled();
    },
  );
});
