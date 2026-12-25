import { describe, expect, it } from "vitest";
import {
  bulkActionInputSchema,
  bulkSelectionSchemaIn,
  declineReasonOptionsIn,
  noteInputSchema,
  stageChangeFormSchema,
  stageChangeInputSchema,
} from "@/lib/validation/applicant";

describe("stageChangeInputSchema", () => {
  it.each(["shortlisted", "interview", "offer", "hired"])("accepts the target %s with no note", (status) => {
    expect(stageChangeInputSchema("en").parse({ status, note: "" })).toEqual({ status, note: "" });
  });

  it.each(["", "applied", "viewed", "withdrawn", "Interview", "elsewhere"])("refuses the target '%s'", (status) => {
    const result = stageChangeInputSchema("en").safeParse({ status, note: "" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Choose a stage.");
  });

  it("trims the note and keeps an empty one empty", () => {
    expect(stageChangeInputSchema("en").parse({ status: "offer", note: "  Start in May  " }).note).toBe("Start in May");
    expect(stageChangeInputSchema("en").parse({ status: "offer", note: "   " }).note).toBe("");
  });

  it("takes no limit on the note, which the database enforces", () => {
    expect(stageChangeInputSchema("en").safeParse({ status: "offer", note: "a".repeat(5000) }).success).toBe(true);
  });

  it("needs a reason for a decline, and trims it", () => {
    expect(stageChangeInputSchema("en").parse({ status: "rejected", note: "  Position filled  " })).toEqual({ status: "rejected", note: "Position filled" });
    for (const note of ["", "   ", "\n\t"]) {
      const result = stageChangeInputSchema("en").safeParse({ status: "rejected", note });
      expect(result.success).toBe(false);
      expect(result.error?.issues[0]).toMatchObject({ path: ["note"], message: "Enter a reason." });
    }
  });
});

describe("stageChangeFormSchema", () => {
  const schema = stageChangeFormSchema(1000, 1, "en");

  it("accepts a note of the limit and refuses one character more, after trimming", () => {
    expect(schema.safeParse({ status: "offer", reason: "", note: `  ${"a".repeat(1000)}  ` }).success).toBe(true);
    const over = schema.safeParse({ status: "offer", reason: "", note: "a".repeat(1001) });
    expect(over.success).toBe(false);
    expect(over.error?.issues[0].message).toBe("Note must be at most 1000 characters");
  });

  it("quotes the limit it was built with", () => {
    expect(stageChangeFormSchema(5, 1, "en").safeParse({ status: "offer", reason: "", note: "abcdef" }).error?.issues[0].message).toBe(
      "Note must be at most 5 characters",
    );
  });

  it("ignores the reason for a stage other than Not selected", () => {
    expect(schema.parse({ status: "interview", reason: "position_filled", note: "Week 41" })).toMatchObject({ status: "interview", note: "Week 41" });
  });

  it.each([
    ["position_filled", "Position filled"],
    ["qualifications_not_matching", "Qualifications do not match the requirements of this role"],
  ])("turns the template %s into its text as the note of a decline", (reason, text) => {
    expect(schema.parse({ status: "rejected", reason, note: "" })).toMatchObject({ status: "rejected", note: text });
  });

  it("offers the two templates and Other, with the wording the candidate reads", () => {
    expect(declineReasonOptionsIn("en")).toEqual([
      { value: "position_filled", label: "Position filled" },
      { value: "qualifications_not_matching", label: "Qualifications do not match the requirements of this role" },
      { value: "other", label: "Other" },
    ]);
  });

  it("takes the typed text as the reason of a decline with Other, 1 to the limit of characters", () => {
    expect(schema.parse({ status: "rejected", reason: "other", note: "  Moved abroad  " })).toMatchObject({ note: "Moved abroad" });
    expect(schema.safeParse({ status: "rejected", reason: "other", note: "a".repeat(1000) }).success).toBe(true);
    const over = schema.safeParse({ status: "rejected", reason: "other", note: "a".repeat(1001) });
    expect(over.error?.issues[0].message).toBe("Note must be at most 1000 characters");
  });

  it("does not check the length of a note that is not sent: a template decline ignores the hidden text", () => {
    const hidden = schema.safeParse({ status: "rejected", reason: "position_filled", note: "a".repeat(1001) });
    expect(hidden.success).toBe(true);
    expect(hidden.data?.note).toBe("Position filled");
  });

  it("blocks a decline with no reason, an unknown reason, or Other with blank text", () => {
    for (const reason of ["", "bogus"]) {
      const result = schema.safeParse({ status: "rejected", reason, note: "typed text is not enough" });
      expect(result.error?.issues[0]).toMatchObject({ path: ["reason"], message: "Choose a reason." });
    }
    const blank = schema.safeParse({ status: "rejected", reason: "other", note: "   " });
    expect(blank.error?.issues[0]).toMatchObject({ path: ["note"], message: "Enter a reason." });
  });
});

describe("noteInputSchema", () => {
  it("trims a note and keeps it as typed text", () => {
    expect(noteInputSchema("en").parse({ body: "  <b>x</b>  " })).toEqual({ body: "<b>x</b>" });
  });

  it("blocks an empty or blank note", () => {
    for (const body of ["", "   ", "\n \t"]) {
      expect(noteInputSchema("en").safeParse({ body }).error?.issues[0].message).toBe("Enter a note.");
    }
  });

  it("accepts 2000 characters and blocks 2001", () => {
    expect(noteInputSchema("en").safeParse({ body: "a".repeat(2000) }).success).toBe(true);
    expect(noteInputSchema("en").safeParse({ body: "a".repeat(2001) }).error?.issues[0].message).toBe("Note must be at most 2000 characters");
  });
});

const idList = (count: number) => Array.from({ length: count }, (_, index) => `0a1b2c3d-0000-4000-8000-${String(index).padStart(12, "0")}`);

describe("bulkSelectionSchema", () => {
  it("allows 1 to 100 ids and refuses 0, 101 and an id that is not valid", () => {
    for (const count of [1, 3, 100]) expect(bulkSelectionSchemaIn("en").safeParse(idList(count)).success).toBe(true);
    for (const count of [0, 101]) {
      expect(bulkSelectionSchemaIn("en").safeParse(idList(count)).error?.issues[0].message).toBe("Select between 1 and 100 applicants");
    }
    expect(bulkSelectionSchemaIn("en").safeParse(["nope"]).success).toBe(false);
  });
});

describe("bulkActionInputSchema", () => {
  it("takes 1 to 100 ids, a stage an employer can choose and a trimmed note, and needs a reason for a decline", () => {
    expect(bulkActionInputSchema("en").parse({ applicationIds: idList(100), status: "offer", note: " Week 41 " }).note).toBe("Week 41");
    expect(bulkActionInputSchema("en").safeParse({ applicationIds: idList(101), status: "offer", note: "" }).success).toBe(false);
    expect(bulkActionInputSchema("en").safeParse({ applicationIds: [], status: "offer", note: "" }).success).toBe(false);
    expect(bulkActionInputSchema("en").safeParse({ applicationIds: idList(1), status: "rejected", note: " " }).error?.issues[0].message).toBe("Enter a reason.");
  });
});
