import type { Page } from "@playwright/test";
import { localeNames, locales, textDirection, type Locale } from "@/lib/i18n/locale";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { expectNoAxeViolations } from "./support/axe";
import { execute } from "./support/db";
import { waitForHydration } from "./support/hydration";
import { createCommittedUser } from "./support/login";
import { overflow } from "./support/login-page";
import { signInBrowser } from "./support/session";
import { expect, test } from "./support/test";

// The pages in Lithuanian, Arabic, Polish, Czech and German. release_languages is switched on for the whole database, so
// this file is a project of its own. A browser fetches only its page's language, after the page itself
// (lib/i18n/messages.ts), so these tests also cover what happens before that file arrives and when it does not.

const others = locales.filter((lang) => lang !== "en");

function setLanguagesRelease(on: boolean): void {
  execute(`update private.settings set value = '${on}' where key = 'release_languages'`);
}

test.beforeAll(() => setLanguagesRelease(true));
test.afterAll(() => setLanguagesRelease(false));

const showPassword = (page: Page, lang: Locale) => page.getByRole("button", { name: formsMessages(lang).showPassword, exact: true });

// What went wrong in the browser: an error React could not recover from, or one logged (a hydration mismatch).
function browserErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

// The scripts of a page that hold a text of p_lang: the build may write its letters as escapes.
function holdsLanguage(script: string, lang: Locale): boolean {
  const text = formsMessages(lang).showPassword;
  const escaped = text.replace(/[^\x20-\x7e]/g, (letter) => `\\u${letter.charCodeAt(0).toString(16).padStart(4, "0")}`);
  return script.includes(text) || script.toLowerCase().includes(escaped.toLowerCase());
}

for (const lang of others) {
  test.describe(`the site in ${lang}`, () => {
    test("the public pages are served in the language and its direction, fit a phone and have no errors", async ({ page }) => {
      test.slow();
      const errors = browserErrors(page);
      await page.setViewportSize({ width: 360, height: 900 });
      for (const path of ["", "/jobs", "/employers", "/login", "/signup"]) {
        await page.goto(`/${lang}${path}`);
        await expect(page).toHaveURL(`/${lang}${path}`);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator("html")).toHaveAttribute("dir", textDirection(lang));
        // Else a browser that always translates the language turns the page back into English.
        await expect(page.locator("html")).toHaveAttribute("translate", "no");
        await expect(page.locator('head meta[name="google"]')).toHaveAttribute("content", "notranslate");
        await expect(page.getByRole("link", { name: siteMessages(lang).skipToContent })).toBeAttached();
        await expectNoAxeViolations(page);
        expect(await overflow(page), `${path} is wider than the screen`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });

    test("the sign-up form answers in the language, and the browser fetched no other one", async ({ page }) => {
      const scripts: Promise<string>[] = [];
      page.on("response", (response) => {
        if (response.request().resourceType() === "script") scripts.push(response.text());
      });
      await page.goto(`/${lang}/signup`);
      const t = accountMessages(lang).signUp;
      const show = showPassword(page, lang);
      await waitForHydration(show);
      await show.click();
      await expect(page.getByRole("button", { name: formsMessages(lang).hidePassword, exact: true })).toBeVisible();

      await page.getByRole("button", { name: t.submit, exact: true }).click();
      const summary = page.getByRole("alert").filter({ hasText: formsMessages(lang).thereIsAProblem });
      await expect(summary).toBeFocused();
      await expect(summary).toContainText(errorMessages(lang).invalidEmail);
      await expect(summary).toContainText(authErrorMessages(lang).passwordTooShort(12));

      const loaded = (await Promise.all(scripts)).join("\n");
      expect(others.filter((other) => holdsLanguage(loaded, other))).toEqual([lang]);
    });

    test("a worker logs in, opens the settings and logs out in the language", async ({ page }) => {
      const worker = await createCommittedUser("worker");
      const errors = browserErrors(page);
      const t = accountMessages(lang).logIn;
      const nav = navigationMessages(lang);
      await page.goto(`/${lang}/login`);
      await waitForHydration(showPassword(page, lang));
      await page.getByLabel(t.email, { exact: true }).fill(worker.email);
      await page.getByLabel(t.password, { exact: true }).fill("Wrong-Passw0rd");
      await page.getByRole("button", { name: t.submit, exact: true }).click();
      await expect(page.getByRole("alert").getByText(authErrorMessages(lang).invalidCredentials)).toBeVisible();

      await page.getByLabel(t.password, { exact: true }).fill(worker.password);
      await page.getByRole("button", { name: t.submit, exact: true }).click();
      await expect(page).toHaveURL(`/${lang}/dashboard/worker`);
      await expectNoAxeViolations(page);

      const account = page.getByRole("banner").getByRole("button", { name: nav.app.account, exact: true });
      await waitForHydration(account);
      await account.click();
      await page.getByRole("banner").getByRole("link", { name: nav.app.settings, exact: true }).click();
      await expect(page).toHaveURL(`/${lang}/settings`);
      await expect(page.getByRole("heading", { level: 1, name: nav.app.settings, exact: true })).toBeVisible();
      await expectNoAxeViolations(page);

      await account.click();
      await page.getByRole("banner").getByRole("button", { name: nav.logOut, exact: true }).click();
      await expect(page).toHaveURL(`/${lang}/login`);
      await expect(page.getByRole("heading", { level: 1, name: t.title, exact: true })).toBeVisible();
      expect(errors).toEqual([]);
    });
  });
}

test("the language switcher opens the same page in the language chosen, which the site then opens in", async ({ page }) => {
  await page.goto("/en/jobs");
  const footer = page.getByRole("contentinfo");
  const switcher = footer.getByRole("button", { name: `${siteMessages("en").language}: ${localeNames.en}` });
  await waitForHydration(switcher);
  await switcher.click();
  await footer.getByRole("link", { name: localeNames.ar, exact: true }).click();
  await expect(page).toHaveURL("/ar/jobs");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.goto("/");
  await expect(page).toHaveURL("/ar");
});

test("a page opened in another language than the country's keeps it at the logo, and no language is kept unless chosen", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-vercel-ip-country": "LT" });
  const kept = async () => (await page.context().cookies()).find(({ name }) => name === "chara_lang")?.value;
  await page.goto("/en/jobs");
  const logo = page.getByRole("banner").getByRole("link", { name: "Chara Pinnacle" });
  await waitForHydration(logo);
  await logo.click();
  await expect(page).toHaveURL("/en");
  expect(await page.evaluate(async () => (await fetch("/lt")).status)).toBe(200);
  expect(await kept()).toBeUndefined();
  await page.goto("/");
  await expect(page).toHaveURL("/lt");
});

test("on a phone the languages are in the menu, which stays open while one is chosen, on the public and the signed-in pages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const chooseArabic = async () => {
    const button = page.getByRole("button", { name: "Menu", exact: true });
    await waitForHydration(button);
    await button.click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("button", { name: `${siteMessages("en").language}: ${localeNames.en}` }).click();
    const box = await menu.getByRole("link", { name: localeNames.ar, exact: true }).boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 360, "the list is on the screen").toBe(true);
    await expectNoAxeViolations(page);
    await menu.getByRole("link", { name: localeNames.ar, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  };
  await page.goto("/en/jobs");
  await chooseArabic();
  await expect(page).toHaveURL("/ar/jobs");

  await signInBrowser(page.context(), await createCommittedUser("worker"));
  await page.goto("/en/saved");
  await chooseArabic();
  await expect(page).toHaveURL("/ar/saved");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
});

test("the settings show the language and change it, and stay on the organisation worked in", async ({ page }) => {
  await signInBrowser(page.context(), await createCommittedUser("worker"));
  await page.goto("/en/settings?org=acme");
  const languages = page.getByRole("navigation", { name: siteMessages("en").language, exact: true });
  await expect(languages.getByRole("link")).toHaveText(locales.map((lang) => localeNames[lang]));
  await expect(languages.locator('[aria-current="true"]')).toHaveText(localeNames.en);
  await languages.getByRole("link", { name: localeNames.de, exact: true }).click();
  await expect(page).toHaveURL("/de/settings?org=acme");
  await expect(page.getByRole("navigation", { name: siteMessages("de").language, exact: true }).locator('[aria-current="true"]')).toHaveText(localeNames.de);
  await expectNoAxeViolations(page);
  await page.goto("/");
  await expect(page).toHaveURL("/de/dashboard/worker");
});

test.describe("the file of the language", () => {
  test("arrives late: the page reads in its language meanwhile, and answers once the file is there", async ({ page }) => {
    const errors = browserErrors(page);
    let arrive = () => {};
    const arrived = new Promise<void>((resolve) => (arrive = resolve));
    let held = 0;
    await page.route("**/_next/static/**/*.js", async (route) => {
      const response = await route.fetch();
      if (holdsLanguage(await response.text(), "lt")) {
        held += 1;
        await arrived;
      }
      await route.fulfill({ response });
    });
    await page.goto("/lt/signup", { waitUntil: "commit" });
    await expect.poll(() => held).toBeGreaterThan(0);
    const heading = page.getByRole("heading", { level: 1, name: accountMessages("lt").signUp.title, exact: true });
    await expect(heading).toBeVisible();
    await expect(showPassword(page, "lt")).toBeVisible();

    arrive();
    await waitForHydration(showPassword(page, "lt"));
    await showPassword(page, "lt").click();
    await expect(page.getByRole("button", { name: formsMessages("lt").hidePassword, exact: true })).toBeVisible();
    await expect(heading).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("does not arrive: the page still works, in English where the texts are missing", async ({ page }) => {
    await page.route("**/_next/static/**/*.js", async (route) => {
      const response = await route.fetch();
      if (holdsLanguage(await response.text(), "lt")) await route.abort();
      else await route.fulfill({ response });
    });
    await page.goto("/lt/signup");
    await waitForHydration(showPassword(page, "en"));
    await showPassword(page, "en").click();
    await expect(page.getByRole("button", { name: formsMessages("en").hidePassword, exact: true })).toBeVisible();
  });
});
