import { describe, expect, it } from "vitest";
import { industryFormSchema, industryInputSchema, searchWords } from "@/lib/validation/industries";
import { fieldErrors } from "@/lib/validation/sign-up";

const errorsFor = (values: { name: string; searchWords: string }) => {
  const result = industryFormSchema("en").safeParse(values);
  return result.success ? {} : fieldErrors(result.error);
};

describe("industries editor", () => {
  it("splits the search words on commas and lines, trims them and keeps each once whatever its case", () => {
    expect(searchWords(" logistics, Freight,\nfreight ,, warehouse\r\n")).toEqual(["logistics", "Freight", "warehouse"]);
    expect(searchWords("")).toEqual([]);
  });

  it("asks for a name of 2 to 120 characters and search words of at most 60 characters, 100 at most", () => {
    expect(errorsFor({ name: " Logistics ", searchWords: "freight, courier" })).toEqual({});
    expect(Object.keys(errorsFor({ name: " L ", searchWords: "" }))).toEqual(["name"]);
    expect(Object.keys(errorsFor({ name: "L".repeat(121), searchWords: "" }))).toEqual(["name"]);
    expect(Object.keys(errorsFor({ name: "Logistics", searchWords: "w".repeat(61) }))).toEqual(["searchWords"]);
    expect(Object.keys(errorsFor({ name: "Logistics", searchWords: Array.from({ length: 101 }, (_, i) => `w${i}`).join(",") }))).toEqual([
      "searchWords",
    ]);
  });

  it("words its errors in the page's language", () => {
    const result = industryFormSchema("de").safeParse({ name: " L ", searchWords: "" });
    expect(result.success ? {} : fieldErrors(result.error)).toEqual({ name: "Der Name muss mindestens 2 Zeichen haben." });
  });

  it("takes one capital letter as the code of an industry, or none to add one", () => {
    const values = { name: "Logistics", searchWords: "" };
    expect(industryInputSchema("en").safeParse({ ...values, code: "H" }).success).toBe(true);
    expect(industryInputSchema("en").safeParse({ ...values, code: "" }).success).toBe(true);
    expect(industryInputSchema("en").safeParse({ ...values, code: "HH" }).success).toBe(false);
  });
});
