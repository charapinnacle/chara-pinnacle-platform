import { ADMIN_ENTRIES, signInStaff } from "./support/admin";
import { accountButton, linkLabels, logOut, mainNavigation, openAccountMenu, PHONE, signedInPage } from "./support/app-shell";
import { expectNoAxeViolations } from "./support/axe";
import { waitForHydration } from "./support/hydration";
import { createCommittedUser } from "./support/login";
import { overflow } from "./support/login-page";
import { FOOTER_LABELS } from "./support/public-pages";
import { registerOrganization, uniqueName } from "./support/organizations";
import { addMember, newTeam } from "./support/team";
import { expect, test } from "./support/test";

const WORKER_LINKS = ["Dashboard", "Find jobs", "Saved", "Applications", "Passport"];

const panelOf = (page: Parameters<typeof accountButton>[0]) =>
  accountButton(page)
    .getAttribute("aria-controls")
    .then((id) => page.locator(`[id="${id}"]`));

test.describe("the menus of the header (UX-01, UX-08)", () => {
  test("on a phone the links are behind a Menu button that covers the page, follows a link, closes with Escape and stays in reach", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker, PHONE);
    await page.goto("/en/dashboard/worker");
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await waitForHydration(menu);
    await expect(mainNavigation(page)).toBeHidden();

    const heading = page.getByRole("heading", { level: 1, name: "Dashboard", includeHidden: true });
    await expect(heading).toBeVisible();
    const before = await heading.boundingBox();
    await menu.click();
    const panel = page.getByRole("dialog", { name: "Menu" });
    await expect(panel).toBeVisible();
    expect(await panel.boundingBox()).toEqual({ x: 0, y: 0, ...PHONE.viewport });
    expect(await heading.boundingBox(), "the menu does not push the page down").toEqual(before);
    await expect(panel.getByRole("button", { name: "Close menu" })).toBeFocused();
    expect(await linkLabels(mainNavigation(page))).toEqual(WORKER_LINKS);
    await expect(page.getByText("Test Candidate").filter({ visible: true })).toBeVisible();
    await expect(panel.getByRole("link", { name: "Edit profile" }), "the passport is already among the links").toHaveCount(0);
    await expect(page.getByRole("link", { name: "Settings", exact: true }).filter({ visible: true })).toHaveAttribute("href", "/en/settings");
    await expect(page.getByRole("button", { name: "Log out" })).toBeVisible();
    await expectNoAxeViolations(page);

    await mainNavigation(page).getByRole("link", { name: "Saved" }).click();
    await expect(page).toHaveURL("/en/saved");
    await expect(panel).toBeHidden();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(mainNavigation(page)).toBeHidden();

    await menu.click();
    await expect(panel).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeFocused();

    await page.goto("/en/settings");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await expect(menu, "the bar stays at the top of a scrolled page").toBeInViewport();
    await waitForHydration(menu);
    await menu.click();
    await panel.getByRole("button", { name: "Log out" }).click();
    await expect(page).toHaveURL(/\/en\/login$/);
    await context.close();
  });

  test("below 768 px an owner of two organisations sees the five links and both organisations in the menu and moves to the other one", async ({ browser }) => {
    const first = uniqueName("First Bau");
    const second = uniqueName("Second Bau");
    const team = await newTeam(first);
    await registerOrganization(team.owner, `${second} GmbH`, second);
    const { context, page } = await signedInPage(browser, team.owner, PHONE);
    await page.goto(`/en/dashboard/employer?org=${team.slug}`);
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await waitForHydration(menu);
    await menu.click();

    expect(await linkLabels(mainNavigation(page))).toEqual(["Dashboard", "Vacancies", "Applicants", "Team", "Billing"]);
    await expect(page.getByText("Your organisations")).toBeVisible();
    const organisations = page.locator("div", { has: page.getByText("Your organisations") }).last();
    await expect(organisations.getByRole("link", { name: first, exact: true })).toHaveAttribute("aria-current", "true");
    await expect(page.getByText("Employer · Owner", { exact: true }).filter({ visible: true })).toBeVisible();
    await expectNoAxeViolations(page);

    await organisations.getByRole("link", { name: second, exact: true }).click();
    await expect(page).toHaveURL(/\/en\/dashboard\/employer\?org=.*second-bau/);
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.click();
    await expect(organisations.getByRole("link", { name: second, exact: true })).toHaveAttribute("aria-current", "true");
    await context.close();
  });

  test("from 768 to 1023 px the links and the account stay behind the Menu button, so the header never runs past the edge", async ({ browser }) => {
    const team = await newTeam(uniqueName("Tablet Bau"));
    for (const width of [800, 820, 1000]) {
      const { context, page } = await signedInPage(browser, team.owner, { viewport: { width, height: 900 } });
      await page.goto(`/en/dashboard/employer?org=${team.slug}`);
      const menu = page.getByRole("button", { name: "Menu", exact: true });
      await waitForHydration(menu);
      await expect(mainNavigation(page)).toBeHidden();
      await expect(accountButton(page)).toBeHidden();
      expect(await overflow(page)).toBeLessThanOrEqual(0);
      await menu.click();
      expect(await linkLabels(mainNavigation(page))).toEqual(["Dashboard", "Vacancies", "Applicants", "Team", "Billing"]);
      const logOut = page.getByRole("button", { name: "Log out" });
      await expect(logOut).toBeVisible();
      const box = await logOut.boundingBox();
      expect(box && box.x + box.width <= width - 16).toBe(true);
      await expectNoAxeViolations(page);
      await context.close();
    }
  });

  test("on a phone without JavaScript Menu is a link that shows the same menu", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker, { ...PHONE, javaScriptEnabled: false });
    await page.goto("/en/dashboard/worker");
    await expect(page.getByRole("button", { name: "Menu", exact: true })).toHaveCount(0);
    await expect(mainNavigation(page)).toBeHidden();
    await page.getByRole("link", { name: "Menu", exact: true }).click();
    expect(await page.getByRole("dialog", { name: "Menu" }).boundingBox()).toEqual({ x: 0, y: 0, ...PHONE.viewport });
    expect(await linkLabels(mainNavigation(page))).toEqual(WORKER_LINKS);
    await expect(mainNavigation(page).getByRole("link", { name: "Dashboard" })).toHaveAttribute("aria-current", "page");
    await mainNavigation(page).getByRole("link", { name: "Applications" }).click();
    await expect(page).toHaveURL("/en/applications");
    await context.close();
  });

  test("the account menu closes when Tab leaves its last item", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker);
    await page.goto("/en/dashboard/worker");
    const button = accountButton(page);
    await waitForHydration(button);
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const panel = await panelOf(page);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(panel.getByRole("button", { name: "Log out" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
    await context.close();
  });

  test("the account menu opens with the keyboard, is entered with Tab, closes with Escape and follows a link", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker);
    await page.goto("/en/dashboard/worker");
    const button = accountButton(page);
    await waitForHydration(button);
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const panel = await panelOf(page);
    await expect(panel).toBeVisible();
    await expect(panel).toContainText("Test Candidate");
    await expect(panel).toContainText("Worker");
    expect(await linkLabels(panel)).toEqual(["Edit profile", "Settings", "My reports"]);
    await expect(panel.getByRole("button", { name: "Log out" })).toBeVisible();
    await expectNoAxeViolations(page);

    await page.keyboard.press("Tab");
    await expect(panel.getByRole("link", { name: "Edit profile" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
    await expect(panel).toBeHidden();

    await page.keyboard.press("Space");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("heading", { level: 1 }).click();
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Shift+Tab");
    await button.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/en/passport");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await context.close();
  });

  test("the account menu opens with a tap", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker, { hasTouch: true });
    await page.goto("/en/dashboard/worker");
    await waitForHydration(accountButton(page));
    await accountButton(page).tap();
    await expect(accountButton(page)).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("button", { name: "Log out" })).toBeVisible();
    await context.close();
  });

  test("an employer's account menu offers Settings, but not the account deletion that only a candidate has", async ({ browser }) => {
    const team = await newTeam();
    const member = await addMember(team, "member");
    const { context, page } = await signedInPage(browser, member.user);
    await page.goto("/en/dashboard/employer");
    await openAccountMenu(page);
    const panel = await panelOf(page);
    expect(await linkLabels(panel), "the company profile is for the owner and admins").toEqual(["Settings", "My reports"]);
    await expect(panel).toContainText("Employer · Member");
    await expect(panel).toContainText(member.user.email);
    await logOut(page);
    await expect(page).toHaveURL(/\/en\/login$/);
    await context.close();
  });

  test("the header of a signed-in person on a public page has Go to my area and Log out instead of Sign in, and the menu offers them instead of Sign in and Sign up", async ({ browser, page }) => {
    await page.goto("/en/pricing");
    await expect(mainNavigation(page).getByRole("link", { name: "Sign in", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Log out" })).toHaveCount(0);
    await page.setViewportSize({ width: 375, height: 800 });
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/en/signup");

    const worker = await createCommittedUser("worker");
    const session = await signedInPage(browser, worker);
    await session.page.goto("/en/pricing");
    const navigation = mainNavigation(session.page);
    await expect(navigation.getByRole("link", { name: "Go to my area" })).toHaveAttribute("href", "/en/dashboard/worker");
    await expect(navigation.getByRole("button", { name: "Log out" })).toBeVisible();
    await expect(navigation.getByRole("link", { name: "Sign in", exact: true })).toHaveCount(0);
    await expect(navigation.getByRole("link", { name: "Sign up" })).toHaveCount(0);
    await expectNoAxeViolations(session.page);
    await expect(session.page.getByRole("button", { name: "Menu", exact: true })).toBeHidden();
    await session.page.setViewportSize({ width: 375, height: 800 });
    await session.page.getByRole("button", { name: "Menu", exact: true }).click();
    const panel = session.page.getByRole("dialog", { name: "Menu" });
    await expect(panel.getByRole("link", { name: "Go to my area" })).toHaveAttribute("href", "/en/dashboard/worker");
    await expect(panel.getByRole("button", { name: "Log out" })).toBeVisible();
    await expect(panel.getByRole("link", { name: /^Sign (in|up)$/ })).toHaveCount(0);
    await session.page.keyboard.press("Escape");
    await session.page.setViewportSize({ width: 1280, height: 720 });

    await navigation.getByRole("link", { name: "Go to my area" }).click();
    await expect(session.page).toHaveURL("/en/dashboard/worker");
    await session.page.goto("/en/about");
    await session.page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Log out" }).click();
    await expect(session.page).toHaveURL(/\/en\/login$/);
    await session.context.close();
  });

  test("the signed-in area has one small line of legal links, and the public pages the compact footer; none is about billing", async ({ browser }) => {
    const worker = await createCommittedUser("worker");
    const { context, page } = await signedInPage(browser, worker);
    await page.goto("/en/saved");
    const legal = page.getByRole("navigation", { name: "Legal" });
    await expect(legal.getByRole("link")).toHaveText(["Terms", "Privacy", "Imprint", "All legal documents"]);
    await expect(legal.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/en/legal/terms-of-service");
    await expect(legal.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/en/legal/privacy-policy");
    await expect(legal.getByRole("link", { name: "Imprint" })).toHaveAttribute("href", "/en/imprint");
    await expect(legal.getByRole("link", { name: "All legal documents" })).toHaveAttribute("href", "/en/legal");
    await legal.getByRole("link", { name: "All legal documents" }).click();
    await expect(page).toHaveURL("/en/legal");
    await expect(page.getByRole("main").getByRole("listitem").getByRole("link")).toHaveCount(10);
    await expect(page.getByRole("main").locator('a[href="/en/legal/subscription-and-billing-terms"]')).toHaveCount(0);

    await page.goto("/en/pricing");
    const footer = page.getByRole("navigation", { name: "Footer" });
    await expect(footer.getByRole("link")).toHaveText(FOOTER_LABELS);
    await expect(footer.getByRole("link", { name: "All legal documents" })).toHaveAttribute("href", "/en/legal");
    await context.close();

    const team = await newTeam();
    const employer = await signedInPage(browser, team.owner);
    await employer.page.goto("/en/dashboard/employer");
    await expect(employer.page.getByRole("navigation", { name: "Legal" }).getByRole("link")).toHaveText(["Terms", "Privacy", "Imprint", "All legal documents"]);
    await employer.page.getByRole("navigation", { name: "Legal" }).getByRole("link", { name: "All legal documents" }).click();
    await expect(employer.page.getByRole("main").locator('a[href="/en/legal/subscription-and-billing-terms"]')).toHaveCount(1);
    await employer.context.close();
  });

  test("the console keeps its own navigation, has the account menu in the header, and on a phone has both behind the Menu button", async ({ page }) => {
    await signInStaff(page, "admin");
    const administration = page.getByRole("navigation", { name: "Administration" });
    await expect(administration.getByRole("link")).toHaveText(ADMIN_ENTRIES);
    await expect(page.getByRole("link", { name: "Chara Pinnacle" })).toHaveAttribute("href", "/en/admin");
    await openAccountMenu(page);
    await expect(await panelOf(page)).toContainText("Platform Administrator");
    await expectNoAxeViolations(page);

    await page.setViewportSize(PHONE.viewport);
    await page.goto("/en/admin");
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    await expect(administration).toBeHidden();
    await expect(accountButton(page)).toBeHidden();
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await waitForHydration(menu);
    await menu.click();
    const panel = page.getByRole("dialog", { name: "Menu" });
    await expect(administration.getByRole("link")).toHaveText(ADMIN_ENTRIES);
    await expect(administration.locator('[aria-current="page"]')).toHaveText("Dashboard");
    await expect(panel).toContainText("Platform Administrator");
    await expect(panel.getByRole("button", { name: "Log out" })).toBeVisible();
    expect(await panel.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
    await expectNoAxeViolations(page);
  });
});
