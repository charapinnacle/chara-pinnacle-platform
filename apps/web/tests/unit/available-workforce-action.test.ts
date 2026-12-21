import { beforeEach, describe, expect, it, vi } from "vitest";

const rpcMock = vi.fn();
const releasedMock = vi.hoisted(() => vi.fn());
const logFaultMock = vi.hoisted(() => vi.fn(() => "ref-1"));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));
vi.mock("@/lib/dal/release", () => ({ isReleased: releasedMock }));
vi.mock("@/lib/fault", () => ({ logFault: logFaultMock, faultMessage: (reference: string) => `Something went wrong (${reference})` }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ rpc: rpcMock }) }));
vi.mock("@/lib/dal/reference", () => ({ getCountries: async () => [{ code: "NP", name: "Nepalas" }] }));

const { searchAvailableWorkforce } = await import("@/lib/actions/available-workforce");

const input = { occupation: "7212", destination: "de", workers: "100", within_days: "60" };
const UNAVAILABLE = { failure: "The available workforce cannot be searched at the moment." };

beforeEach(() => {
  vi.clearAllMocks();
  releasedMock.mockResolvedValue(true);
  rpcMock.mockResolvedValue({ data: [], error: null });
});

// FR-K3 step Search: the action behind the Available workforce search.
describe("searchAvailableWorkforce", () => {
  it("sends the checked values and returns a page", async () => {
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual({ page: { suppliers: [], nextCursor: null } });
    expect(rpcMock).toHaveBeenCalledWith("search_available_workforce", {
      p_destination: "DE",
      p_occupation: "7212",
      p_workers_needed: 100,
      p_within_days: 60,
      p_cursor: undefined,
    });
  });

  it("names the source country of a listing as the page's country list does", async () => {
    const listing = {
      source_country: "NP",
      source_country_name: "Nepal",
      available: "10-24",
      monthly_capacity: "5-9",
      available_from: "2027-01-01",
      confirmed_at: "2026-12-01T00:00:00Z",
    };
    rpcMock.mockResolvedValueOnce({
      data: [{ id: "s1", slug: "s", display_name: "S", organization_type: "staffing_company", supply: "x", available_now: true, listings: [listing], next_cursor: null }],
      error: null,
    });
    const result = await searchAvailableWorkforce(input, null);
    expect(result.page?.suppliers[0].listings[0].sourceCountry).toBe("Nepalas");
  });

  it("returns field errors and sends nothing for invalid values or while release 2a is off", async () => {
    await expect(searchAvailableWorkforce({ ...input, workers: "0" }, null)).resolves.toMatchObject({ errors: { workers: expect.any(String) } });
    releasedMock.mockResolvedValue(false);
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual(UNAVAILABLE);
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("explains the plan and the search limit", async () => {
    rpcMock.mockResolvedValueOnce({ data: null, error: { message: "CHARA_FEATURE_NOT_IN_PLAN", code: "P0001" } });
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual({ refused: "not_in_plan" });
    rpcMock.mockResolvedValueOnce({ data: null, error: { message: "CHARA_RATE_LIMITED", code: "P0001" } });
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual({ refused: "rate_limited" });
  });

  it.each([
    ["a caller without an employer organisation", { message: "CHARA_FORBIDDEN", code: "42501" }],
    ["a visitor refused at the grant", { message: "permission denied for function search_available_workforce", code: "42501" }],
    ["the release switched off", { message: "CHARA_NOT_FOUND", code: "P0002" }],
  ])("answers %s as unavailable without logging a fault", async (_, error) => {
    rpcMock.mockResolvedValueOnce({ data: null, error });
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual(UNAVAILABLE);
    expect(logFaultMock).not.toHaveBeenCalled();
  });

  it("logs any other error as a fault", async () => {
    rpcMock.mockResolvedValueOnce({ data: null, error: { message: "boom", code: "XX000" } });
    await expect(searchAvailableWorkforce(input, null)).resolves.toEqual({ failure: "Something went wrong (ref-1)" });
    expect(logFaultMock).toHaveBeenCalledOnce();
  });
});
