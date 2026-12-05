import { describe, expect, it } from "vitest";
import { educationYears } from "@/lib/passport/education";
import { educationSchema } from "@/lib/validation/passport-extensions";

const base = { institution: "University of Lagos", qualification: "BSc", fieldOfStudy: "", startYear: "", endYear: "" };

describe("an education entry", () => {
  it("keeps the optional values empty as null and the years as numbers", () => {
    expect(educationSchema("2026-12-05").parse({ ...base, startYear: "2015", endYear: "2019" })).toEqual({
      institution: "University of Lagos",
      qualification: "BSc",
      fieldOfStudy: null,
      startYear: 2015,
      endYear: 2019,
    });
  });

  it("refuses an end year before the start year, a start year after this year and an end year more than six years ahead", () => {
    const parse = (startYear: string, endYear: string) => educationSchema("2026-12-05").safeParse({ ...base, startYear, endYear }).success;
    expect(parse("2020", "2018")).toBe(false);
    expect(parse("2027", "")).toBe(false);
    expect(parse("", "2032")).toBe(true);
    expect(parse("", "2033")).toBe(false);
  });

  it("shows its years as a period, a single year or an open period", () => {
    expect(educationYears({ startYear: 2015, endYear: 2019 })).toBe("2015 to 2019");
    expect(educationYears({ startYear: null, endYear: 2019 })).toBe("2019");
    expect(educationYears({ startYear: 2024, endYear: null })).toBe("2024 to now");
    expect(educationYears({ startYear: null, endYear: null })).toBeNull();
  });
});
