import { describe, expect, it } from "vitest";
import {
  exportStateLabel,
  exportStates,
  exportStateTones,
  formatSize,
  isExportState,
  notIncludedText,
  requestRefusal,
} from "@/lib/data-export/presentation";
import { dataExportPath } from "@/lib/routes";

// FR-S3 AC8 (V29): the export page's states and messages.
describe("data export presentation", () => {
  it("names every state of list_my_data_exports in words and with a tone", () => {
    expect([...exportStates].sort()).toEqual(["expired", "failed", "preparing", "ready"]);
    for (const state of exportStates) {
      expect(exportStateLabel(state, "en").length).toBeGreaterThan(3);
      expect(exportStateTones[state]).toBeDefined();
    }
    expect(isExportState("ready")).toBe(true);
    expect(isExportState("queued")).toBe(false);
    expect(isExportState("constructor")).toBe(false);
  });

  it("says that an export is already being prepared, or from when a new one is accepted", () => {
    expect(requestRefusal("export_pending", undefined, "en")).toMatch(/^An export is already being prepared/);
    expect(requestRefusal("export_recent", "2026-12-11 08:30:00+00", "en")).toBe(
      "You can ask for a new export from 11 December 2026 at 08:30 UTC.",
    );
    expect(requestRefusal("export_recent", "not a time", "en")).toBe("You asked for an export recently. Try again later.");
    expect(requestRefusal(undefined, undefined, "en")).toBeNull();
    expect(requestRefusal("release_off", undefined, "en")).toBeNull();
  });

  it("writes file sizes in bytes, KB and MB", () => {
    expect(formatSize(512, "en")).toBe("512 bytes");
    expect(formatSize(2048, "en")).toBe("2 KB");
    expect(formatSize(5_400_000, "en")).toBe("5.1 MB");
    expect(formatSize(5_400_000, "de")).toBe("5,1 MB");
  });

  it("says how many documents a copy left out", () => {
    expect(notIncludedText(1, "en")).toBe("1 document was not included (see README.txt)");
    expect(notIncludedText(3, "en")).toBe("3 documents were not included (see README.txt)");
    expect(notIncludedText(3, "pl")).toBe("3 dokumenty nie zostały dołączone (zob. README.txt)");
  });

  it("lives under the account settings", () => {
    expect(dataExportPath("en")).toBe("/en/settings/data-export");
  });
});
