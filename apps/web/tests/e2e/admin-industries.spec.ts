import { signInStaff } from "./support/admin";
import { expectNoAxeViolations } from "./support/axe";
import { execute, query } from "./support/db";
import { expect, test } from "./support/test";

// The industries page of the console. The test adds a search word of its own to Mining and quarrying, which no other spec
// types, and puts the words back. Adding an industry is covered by the database test, as a new one would show in the lists
// of other specs.

const WORD = "e2e quarry word";

function miningWords(): string[] {
  return query<{ synonyms: string[] }>(`select synonyms from public.industries where code = 'B'`)[0].synonyms;
}

test.describe("the industries of the console", () => {
  test.describe.configure({ mode: "serial" });

  test.afterEach(() => {
    execute(`update public.industries set synonyms = array_remove(synonyms, '${WORD}') where code = 'B'`);
  });

  test("Trust & Safety is refused; the administrator adds a search word, which is audited, and a duplicate name is refused", async ({ page }) => {
    await signInStaff(page, "trust_safety");
    expect((await page.goto("/en/admin/industries"))?.status()).toBe(404);
    await page.context().clearCookies();

    await signInStaff(page, "admin", "/en/admin/industries");
    await expect(page.getByRole("heading", { name: "Industries", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Named under Other" })).toBeVisible();
    await expectNoAxeViolations(page);

    const before = miningWords();
    await page.getByRole("button", { name: "Edit Mining and quarrying" }).click();
    const words = page.getByRole("textbox", { name: "Search words" });
    await expect(words).toHaveValue(before.join(", "));
    await words.fill(`${before.join(", ")}, ${WORD}`);
    await page.getByRole("button", { name: "Save industry" }).click();
    await expect(page.getByText("Mining and quarrying is saved", { exact: true })).toBeVisible();
    await expect(page.getByRole("row").filter({ hasText: "Mining and quarrying" })).toContainText(WORD);
    expect(miningWords()).toEqual([...before, WORD]);
    expect(
      query<{ n: number }>(
        `select count(*)::int as n from audit.log where action = 'industry.updated' and entity_id = 'B'
         and metadata #> '{after,synonyms}' ? '${WORD}'`,
      )[0].n,
    ).toBe(1);

    await page.getByRole("button", { name: "Add industry" }).click();
    await page.getByRole("textbox", { name: "Name" }).fill("construction");
    await page.getByRole("button", { name: "Save industry" }).click();
    await expect(page.locator("#industry-new-name-error")).toHaveText("Another industry already has this name.");
  });
});
