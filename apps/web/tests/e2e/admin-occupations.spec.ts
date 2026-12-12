import { signInStaff } from "./support/admin";
import { expectNoAxeViolations } from "./support/axe";
import { execute, query } from "./support/db";
import { expect, test } from "./support/test";

// The occupations page of the console. The test adds a search word of its own to Software developers (2512), which no
// other spec types, and puts the words back.

const WORD = "e2e devops word";

function softwareWords(): string[] {
  return query<{ synonyms: string[] }>(`select synonyms from public.occupations where code = '2512'`)[0].synonyms;
}

test.describe("the occupations of the console", () => {
  test.describe.configure({ mode: "serial" });

  test.afterEach(() => {
    execute(`update public.occupations set synonyms = array_remove(synonyms, '${WORD}') where code = '2512'`);
  });

  test("Trust & Safety is refused; the administrator finds an occupation, adds a search word, which is audited, and a duplicate name is refused", async ({ page }) => {
    await signInStaff(page, "trust_safety");
    expect((await page.goto("/en/admin/occupations"))?.status()).toBe(404);
    await page.context().clearCookies();

    await signInStaff(page, "admin", "/en/admin/occupations");
    await expect(page.getByRole("heading", { name: "Occupations", level: 1 })).toBeVisible();
    await expectNoAxeViolations(page);

    await page.getByRole("textbox", { name: "Find an occupation" }).fill("2512");
    await expect(page.getByRole("region", { name: "Occupations" }).getByRole("row")).toHaveCount(2);

    const before = softwareWords();
    await page.getByRole("button", { name: "Edit Software developers" }).click();
    const words = page.getByRole("textbox", { name: "Search words" });
    await expect(words).toHaveValue(before.join(", "));
    await words.fill(`${before.join(", ")}, ${WORD}`);
    await page.getByRole("button", { name: "Save occupation" }).click();
    await expect(page.getByText("Software developers is saved", { exact: true })).toBeVisible();
    await expect(page.getByRole("row").filter({ hasText: "Software developers" })).toContainText(WORD);
    expect(softwareWords()).toEqual([...before, WORD]);
    expect(
      query<{ n: number }>(
        `select count(*)::int as n from audit.log where action = 'occupation.updated' and entity_id = '2512'
         and metadata #> '{after,synonyms}' ? '${WORD}'`,
      )[0].n,
    ).toBe(1);

    await page.getByRole("button", { name: "Edit Software developers" }).click();
    await page.getByRole("textbox", { name: "Name" }).fill("web and multimedia developers");
    await page.getByRole("button", { name: "Save occupation" }).click();
    await expect(page.locator("#occupation-2512-name-error")).toHaveText("Another occupation already has this name.");
  });
});
