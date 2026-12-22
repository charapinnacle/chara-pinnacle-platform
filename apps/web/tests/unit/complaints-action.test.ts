import { beforeEach, describe, expect, it, vi } from "vitest";

const rpcMock = vi.fn();
const signMock = vi.fn();
const fromMock = vi.fn(() => ({ createSignedUploadUrl: signMock }));
const requireUserMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/i18n/server", () => ({ requestLang: async () => "en" }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/dal/session", () => ({ requireUser: requireUserMock }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ rpc: rpcMock, storage: { from: fromMock } }) }));

const { submitComplaint } = await import("@/lib/actions/complaints");

const USER = "6f1c2d52-8a64-4d0e-a1c4-6b0b1d7b4d11";
const FILE = "0b8f7a3e-2c1d-4e5f-9a6b-7c8d9e0f1a2b";
const base = {
  category: "billing_or_refund",
  details: "I was charged twice for the same month.",
  outcome: "Refund the second charge.",
  incidentOn: "",
  reference: "INV-1042",
  goodFaith: true,
  files: [],
};
const failure = (message: string, details = "") => ({ data: null, error: { message, details, code: "P0001" } });

beforeEach(() => {
  vi.clearAllMocks();
  rpcMock.mockResolvedValue({ data: [{ reference: "R-000042", files: [] }], error: null });
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

describe("submitComplaint", () => {
  it("sends the complaint with clean file names and signs an upload for each stored file", async () => {
    const path = `${USER}/${FILE}/My_receipt.png`;
    rpcMock.mockResolvedValue({ data: [{ reference: "R-000042", files: [path] }], error: null });
    signMock.mockResolvedValue({ data: { path, token: "t1", signedUrl: "https://x" }, error: null });

    const result = await submitComplaint({ ...base, files: [{ name: "My receipt.png", size: 2048, type: "image/png" }] });

    expect(result).toEqual({ reference: "R-000042", uploads: [{ path, token: "t1" }] });
    expect(requireUserMock).toHaveBeenCalled();
    expect(rpcMock).toHaveBeenCalledWith("submit_complaint", {
      p_category: "billing_or_refund",
      p_details: base.details,
      p_requested_outcome: base.outcome,
      p_good_faith: true,
      p_incident_on: undefined,
      p_related_reference: "INV-1042",
      p_files: [{ name: "My_receipt.png", mime: "image/png", size: 2048 }],
    });
    expect(fromMock).toHaveBeenCalledWith("complaint-files");
  });

  it("refuses bad input before calling the database", async () => {
    const result = await submitComplaint({ ...base, details: "Too short", goodFaith: false });
    expect(Object.keys(result.errors ?? {}).sort()).toEqual(["details", "goodFaith"]);
    const four = Array.from({ length: 4 }, (_, index) => ({ name: `f${index}.pdf`, size: 10, type: "application/pdf" }));
    expect((await submitComplaint({ ...base, files: four })).errors).toHaveProperty("files");
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("accepts today in a time zone ahead of UTC and refuses a later day", async () => {
    vi.useFakeTimers({ now: new Date("2027-03-01T21:00:00Z") });
    try {
      expect(await submitComplaint({ ...base, incidentOn: "2027-03-02" })).toHaveProperty("reference");
      expect((await submitComplaint({ ...base, incidentOn: "2027-03-03" })).errors).toHaveProperty("incidentOn");
    } finally {
      vi.useRealTimers();
    }
  });

  it("maps the database refusals to a field or a message", async () => {
    rpcMock.mockResolvedValueOnce(failure("CHARA_RATE_LIMITED"));
    expect((await submitComplaint(base)).message).toMatch(/five complaints today/);
    rpcMock.mockResolvedValueOnce(failure("CHARA_INVALID_INPUT", "incident_on"));
    expect(await submitComplaint(base)).toEqual({ errors: { incidentOn: "Check this value." } });
    rpcMock.mockResolvedValueOnce(failure("XX000"));
    expect((await submitComplaint(base)).message).toBeTruthy();
  });

  it("keeps the complaint when an upload link cannot be signed", async () => {
    rpcMock.mockResolvedValue({ data: [{ reference: "R-000043", files: [`${USER}/${FILE}/a.pdf`] }], error: null });
    signMock.mockResolvedValue({ data: null, error: { message: "denied" } });
    const result = await submitComplaint({ ...base, files: [{ name: "a.pdf", size: 10, type: "application/pdf" }] });
    expect(result).toEqual({ reference: "R-000043", uploads: [] });
  });
});
