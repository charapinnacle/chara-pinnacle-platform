import { beforeEach, describe, expect, it, vi } from "vitest";
import { todayUtc } from "@/lib/validation/passport";

const redirectMock = vi.hoisted(() =>
  vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`);
  }),
);
const revalidateMock = vi.hoisted(() => vi.fn());
const requireUserMock = vi.hoisted(() => vi.fn());
const rpcMock = vi.fn();
const rememberWelcomeMock = vi.hoisted(() => vi.fn());

type Call = { table: string; operation: string; values?: unknown; filters: Record<string, unknown> };
const calls: Call[] = [];
let outcome: { data: unknown; error: unknown } = { data: [], error: null };

function from(table: string) {
  const call: Call = { table, operation: "", filters: {} };
  const chain = {
    insert: (values: unknown) => Object.assign(call, { operation: "insert", values }) && chain,
    update: (values: unknown) => Object.assign(call, { operation: "update", values }) && chain,
    delete: () => Object.assign(call, { operation: "delete" }) && chain,
    eq: (column: string, value: unknown) => Object.assign(call.filters, { [column]: value }) && chain,
    select: () => chain,
    then: (resolve: (value: unknown) => unknown) => {
      calls.push(call);
      return Promise.resolve(outcome).then(resolve);
    },
  };
  return chain;
}

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ redirect: redirectMock }));
vi.mock("next/cache", () => ({ revalidatePath: revalidateMock }));
vi.mock("@/lib/dal/session", () => ({ requireUser: requireUserMock }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ rpc: rpcMock, from }) }));
vi.mock("@/lib/welcome-cookie", () => ({ rememberWelcome: rememberWelcomeMock }));
vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));

const actions = await import("@/lib/actions/passport");

const userId = "6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11";
const skillId = "0a1b2c3d-0000-4000-8000-000000000001";
const GENERIC = "We could not complete this request. Try again.";
const FAULT = {
  message: expect.stringMatching(/^Something went wrong on our side and nothing was changed\. Please try again later\. Reference: [0-9A-F]{8}\.$/),
};

function failure(message: string, code = "P0001", details: string | null = null) {
  return { data: null, error: { message, code, details } };
}

function inDays(days: number): string {
  return new Date(Date.parse(`${todayUtc()}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

beforeEach(() => {
  vi.clearAllMocks();
  calls.length = 0;
  outcome = { data: [{ user_id: userId }], error: null };
  requireUserMock.mockResolvedValue({ id: userId });
  rpcMock.mockResolvedValue({ data: null, error: null });
});

describe("createPassport", () => {
  const input = { firstName: "  Amina ", lastName: "Okafor", country: "ng" };

  it("checks the session, sends the normalised values with English and goes to the welcome screen, once", async () => {
    await expect(actions.createPassport(input)).rejects.toThrow("REDIRECT:/en/onboarding/welcome");
    expect(rememberWelcomeMock).toHaveBeenCalledExactlyOnceWith(userId);
    expect(requireUserMock).toHaveBeenCalledWith("en");
    expect(rpcMock).toHaveBeenCalledWith("create_worker_passport", {
      p_first_name: "Amina",
      p_last_name: "Okafor",
      p_current_country: "NG",
      p_preferred_lang: "en",
    });
  });

  it("treats a second submit, which finds the passport already created, as done", async () => {
    rpcMock.mockResolvedValue({ data: null, error: { message: "duplicate key", code: "23505", details: null } });
    await expect(actions.createPassport(input)).rejects.toThrow("REDIRECT:/en/onboarding/welcome");
  });

  it("returns a message and stays when the database refuses", async () => {
    rpcMock.mockResolvedValue(failure("CHARA_FORBIDDEN"));
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expect(actions.createPassport(input)).resolves.toEqual(FAULT);
    expect(redirectMock).not.toHaveBeenCalled();
    expect(rememberWelcomeMock).not.toHaveBeenCalled();
  });

  it("returns field messages and does not call the database for an invalid input", async () => {
    const result = await actions.createPassport({ firstName: "", lastName: "Okafor1", country: "" });
    expect(Object.keys(result?.errors ?? {}).sort()).toEqual(["country", "firstName", "lastName"]);
    expect(rpcMock).not.toHaveBeenCalled();
  });
});

describe("profile sections", () => {
  it("saves the basics for the signed-in candidate only, with an empty headline as null and the city trimmed", async () => {
    await expect(
      actions.saveBasics({ firstName: "Amina", lastName: "Okafor", country: "ng", headline: "  ", city: " Lagos " }),
    ).resolves.toEqual({});
    expect(calls).toEqual([
      {
        table: "worker_profiles",
        operation: "update",
        values: { first_name: "Amina", last_name: "Okafor", headline: null, current_country: "NG", current_city: "Lagos" },
        filters: { user_id: userId },
      },
    ]);
    expect(revalidateMock).toHaveBeenCalledWith("/en/passport");
    expect(revalidateMock).toHaveBeenCalledWith("/en/dashboard/worker");
  });

  it("D89: sends the candidate to create a passport when no profile row was updated", async () => {
    outcome = { data: [], error: null };
    await expect(
      actions.saveBasics({ firstName: "Amina", lastName: "Okafor", country: "NG", headline: "", city: "" }),
    ).rejects.toThrow("REDIRECT:/en/onboarding");
    expect(revalidateMock).not.toHaveBeenCalled();
  });

  it("saves an occupation code and clears it with an empty value, and refuses free text", async () => {
    await actions.saveOccupation({ occupation: "7411" });
    await actions.saveOccupation({ occupation: "" });
    expect(calls.map((call) => call.values)).toEqual([{ occupation_id: "7411" }, { occupation_id: null }]);
    const refused = await actions.saveOccupation({ occupation: "electrician" });
    expect(refused.errors).toHaveProperty("occupation");
    expect(calls).toHaveLength(2);
  });

  it("saves years and availability, and drops the date unless availability is from a date", async () => {
    await actions.saveExperience({ yearsExperience: "6", availability: "now", availableFrom: inDays(5) });
    await actions.saveExperience({ yearsExperience: "", availability: "from_date", availableFrom: inDays(30) });
    expect(calls.map((call) => call.values)).toEqual([
      { years_experience: 6, availability: "now", available_from: null },
      { years_experience: null, availability: "from_date", available_from: inDays(30) },
    ]);
  });

  it("refuses a start date that is not a date or is missing, before the database is reached", async () => {
    const bad = await actions.saveExperience({ yearsExperience: "", availability: "from_date", availableFrom: "2026-02-30" });
    const none = await actions.saveExperience({ yearsExperience: "", availability: "from_date", availableFrom: "" });
    expect(bad.errors).toHaveProperty("availableFrom");
    expect(none.errors).toHaveProperty("availableFrom");
    expect(calls).toHaveLength(0);
  });

  it("shows the database's refusal of a start date beside the field, without a number", async () => {
    outcome = failure("CHARA_INVALID_INPUT", "P0001", "available_from");
    await expect(
      actions.saveExperience({ yearsExperience: "", availability: "from_date", availableFrom: inDays(-1) }),
    ).resolves.toEqual({ errors: { availableFrom: "Choose today or a later date that is not too far ahead." } });
    expect(revalidateMock).not.toHaveBeenCalled();
  });
});

describe("skills", () => {
  it("adds a trimmed skill for the signed-in candidate", async () => {
    await expect(actions.addSkill({ skill: " Welding " })).resolves.toEqual({});
    expect(calls).toEqual([
      { table: "worker_skills", operation: "insert", values: { worker_user_id: userId, skill: "Welding" }, filters: {} },
    ]);
  });

  it("writes without reading the list first and leaves the duplicate and the limit to the database", async () => {
    await actions.addSkill({ skill: "welding" });
    expect(calls.map((call) => call.operation)).toEqual(["insert"]);
  });

  it("shows a case-variant duplicate that the unique index refused beside the field, not as a success", async () => {
    outcome = failure("duplicate key value violates unique constraint", "23505");
    await expect(actions.addSkill({ skill: "welding" })).resolves.toEqual({
      errors: { skill: "You have already added this skill." },
    });
    expect(revalidateMock).not.toHaveBeenCalled();
  });

  it("refuses an invalid tag before the database is reached", async () => {
    const long = await actions.addSkill({ skill: "x".repeat(51) });
    expect(long.errors?.skill).toBe("A skill can have up to 50 characters.");
    expect(calls).toHaveLength(0);
  });

  it("removes one skill of the signed-in candidate by id and refuses an id that is not one", async () => {
    await actions.removeSkill(skillId);
    expect(calls).toEqual([
      { table: "worker_skills", operation: "delete", filters: { worker_user_id: userId, id: skillId } },
    ]);
    await expect(actions.removeSkill("1 or 1=1")).resolves.toEqual({ message: GENERIC });
    expect(calls).toHaveLength(1);
  });
});

describe("languages, countries and work authorisations", () => {
  it("adds a language with its level", async () => {
    await actions.addLanguage({ language: "EN", level: "B2" });
    expect(calls[0]).toMatchObject({
      table: "worker_languages",
      operation: "insert",
      values: { worker_user_id: userId, language_code: "en", cefr_level: "B2" },
    });
    const refused = await actions.addLanguage({ language: "en", level: "native" });
    expect(refused.errors).toHaveProperty("level");
    expect(calls).toHaveLength(1);
  });

  it("adds and removes a preferred country", async () => {
    await actions.addPreferredCountry({ country: "de" });
    await actions.removePreferredCountry("DE");
    expect(calls).toEqual([
      { table: "worker_preferred_countries", operation: "insert", values: { worker_user_id: userId, country_code: "DE" }, filters: {} },
      { table: "worker_preferred_countries", operation: "delete", filters: { worker_user_id: userId, country_code: "DE" } },
    ]);
  });

  it("adds an authorisation with or without an expiry date and removes it", async () => {
    await actions.addAuthorization({ country: "de", expiresOn: inDays(365) });
    await actions.addAuthorization({ country: "ES", expiresOn: "" });
    await actions.removeAuthorization("ES");
    expect(calls.map((call) => call.values ?? call.filters)).toEqual([
      { worker_user_id: userId, country_code: "DE", expires_on: inDays(365) },
      { worker_user_id: userId, country_code: "ES", expires_on: null },
      { worker_user_id: userId, country_code: "ES" },
    ]);
  });

  it("refuses an expiry date that is not a date before the database is reached", async () => {
    const result = await actions.addAuthorization({ country: "DE", expiresOn: "2027-13-01" });
    expect(result.errors).toHaveProperty("expiresOn");
    expect(calls).toHaveLength(0);
  });

  it("shows the database's refusal of an expiry date beside the field", async () => {
    outcome = failure("CHARA_INVALID_INPUT", "P0001", "expires_on");
    await expect(actions.addAuthorization({ country: "DE", expiresOn: inDays(-1) })).resolves.toEqual({
      errors: { expiresOn: "Choose today or a later date that is not too far ahead." },
    });
  });
});

describe("passport extensions (FR-Q4)", () => {
  const entryId = "0a1b2c3d-0000-4000-8000-000000000002";
  const training = { course: " Welding MIG/MAG level 2 ", provider: "", yearCompleted: "2021" };
  const employment = { role: "Pipe welder", employerName: "", country: "de", fromMonth: "2019-03", toMonth: "", current: true };

  it("adds a training entry for the signed-in candidate with an empty provider as null", async () => {
    await expect(actions.addTraining(training)).resolves.toEqual({});
    expect(calls).toEqual([
      {
        table: "worker_training",
        operation: "insert",
        values: { worker_user_id: userId, course: "Welding MIG/MAG level 2", provider: null, year_completed: 2021 },
        filters: {},
      },
    ]);
    expect(revalidateMock).toHaveBeenCalledWith("/en/passport");
  });

  it("edits only an own entry and says so when the entry is gone", async () => {
    outcome = { data: [{ id: entryId }], error: null };
    await expect(actions.updateTraining(entryId, { ...training, provider: "TÜV Nord" })).resolves.toEqual({});
    expect(calls[0]).toMatchObject({
      table: "worker_training",
      operation: "update",
      values: { course: "Welding MIG/MAG level 2", provider: "TÜV Nord", year_completed: 2021 },
      filters: { worker_user_id: userId, id: entryId },
    });
    outcome = { data: [], error: null };
    await expect(actions.updateTraining(entryId, training)).resolves.toEqual({
      message: "This entry is no longer in your passport. Reload the page.",
    });
    await expect(actions.updateTraining("1 or 1=1", training)).resolves.toEqual({ message: GENERIC });
    expect(calls).toHaveLength(2);
  });

  it("removes a training entry by id", async () => {
    await actions.removeTraining(entryId);
    expect(calls).toEqual([{ table: "worker_training", operation: "delete", filters: { worker_user_id: userId, id: entryId } }]);
  });

  it("refuses a year in the future before the database is reached", async () => {
    const next = String(Number(todayUtc().slice(0, 4)) + 1);
    const result = await actions.addTraining({ ...training, yearCompleted: next });
    expect(result.errors).toHaveProperty("yearCompleted");
    expect(calls).toHaveLength(0);
  });

  it("adds a current employment with months as first days, edits and removes it", async () => {
    outcome = { data: [{ id: entryId }], error: null };
    await actions.addEmployment(employment);
    await actions.updateEmployment(entryId, { ...employment, current: false, toMonth: "2022-11", employerName: "Acme" });
    await actions.removeEmployment(entryId);
    expect(calls.map((call) => call.values ?? call.filters)).toEqual([
      { worker_user_id: userId, role: "Pipe welder", employer_name: null, country_code: "DE", from_month: "2019-03-01", to_month: null },
      { role: "Pipe welder", employer_name: "Acme", country_code: "DE", from_month: "2019-03-01", to_month: "2022-11-01" },
      { worker_user_id: userId, id: entryId },
    ]);
  });

  it("adds and removes a preferred industry and employment type, and refuses values outside the lists", async () => {
    await actions.addPreferredIndustry({ industry: "c" });
    await actions.removePreferredIndustry("C");
    await actions.addPreferredEmploymentType({ employmentType: "seasonal" });
    await actions.removePreferredEmploymentType("seasonal");
    expect(calls.map((call) => [call.table, call.operation, call.values ?? call.filters])).toEqual([
      ["worker_preferred_industries", "insert", { worker_user_id: userId, industry_code: "C" }],
      ["worker_preferred_industries", "delete", { worker_user_id: userId, industry_code: "C" }],
      ["worker_preferred_employment_types", "insert", { worker_user_id: userId, employment_type: "seasonal" }],
      ["worker_preferred_employment_types", "delete", { worker_user_id: userId, employment_type: "seasonal" }],
    ]);
    expect((await actions.addPreferredIndustry({ industry: "Z9" })).errors).toHaveProperty("industry");
    expect((await actions.addPreferredEmploymentType({ employmentType: "hourly" })).errors).toHaveProperty("employmentType");
    await expect(actions.removePreferredIndustry("C; drop")).resolves.toEqual({ message: GENERIC });
    await expect(actions.removePreferredEmploymentType("hourly")).resolves.toEqual({ message: GENERIC });
    expect(calls).toHaveLength(4);
  });
});

describe("refusals of the database", () => {
  it.each([
    ["worker_skills", "You have reached the limit for skills in your passport."],
    ["worker_languages", "You have reached the limit for languages in your passport."],
    ["worker_preferred_countries", "You have reached the limit for preferred countries in your passport."],
    ["worker_training", "You have reached the limit for training entries in your passport."],
    ["worker_employment_history", "You have reached the limit for employment history entries in your passport."],
    ["worker_preferred_industries", "You have reached the limit for preferred industries in your passport."],
  ])("names the limit of %s", async (table, message) => {
    outcome = failure("CHARA_LIMIT_REACHED", "P0001", table);
    await expect(actions.addPreferredCountry({ country: "DE" })).resolves.toEqual({ message });
    expect(revalidateMock).not.toHaveBeenCalled();
  });

  it("says that an item is already in the passport", async () => {
    outcome = failure("duplicate key value violates unique constraint", "23505");
    await expect(actions.addLanguage({ language: "en", level: "B2" })).resolves.toEqual({
      message: "This is already in your passport.",
    });
  });

  it.each([["23514"], ["23503"]])("asks to check the values after the database refused with %s", async (code) => {
    outcome = failure("violates constraint", code);
    await expect(actions.addPreferredCountry({ country: "XX" })).resolves.toEqual({
      message: "Check the values and try again.",
    });
  });

  it("shows anything else as a system fault with a reference and none of the database text", async () => {
    outcome = failure("relation does not exist", "42P01");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const result = await actions.addPreferredCountry({ country: "DE" });
    expect(result).toEqual(FAULT);
    expect(result.message).not.toContain("relation");
  });
});
