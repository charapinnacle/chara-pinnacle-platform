import type { Page } from "@playwright/test";
import { expectNoAxeViolations } from "./support/axe";
import { generateRecoveryPath, sessionClaims } from "./support/login";
import { logIn } from "./support/login-page";
import { factorRows, newOwner, signInBeforeSetup } from "./support/mfa";
import { expect, test } from "./support/test";

// Chromium's virtual authenticator stands in for Face ID or a fingerprint: it keeps the passkey and confirms the user.
async function addPasskeyDevice(page: Page): Promise<void> {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("WebAuthn.enable");
  await cdp.send("WebAuthn.addVirtualAuthenticator", {
    options: {
      protocol: "ctap2",
      transport: "internal",
      hasResidentKey: true,
      hasUserVerification: true,
      isUserVerified: true,
      automaticPresenceSimulation: true,
    },
  });
}

test.describe("two-step verification: passkeys (D93)", () => {
  test("an owner sets up a passkey instead of an app, logs in with it and confirms a new password with it", async ({
    page,
  }) => {
    const user = await newOwner();
    await addPasskeyDevice(page);
    await signInBeforeSetup(page, user);
    await expect(page.getByRole("button", { name: "Use an authenticator app instead" })).toBeVisible();
    await expectNoAxeViolations(page);
    await page.getByRole("button", { name: "Use a passkey" }).click();
    await expect(page).toHaveURL(/\/en\/onboarding\/welcome$/);
    expect(factorRows(user.id)).toEqual([{ friendly_name: "Passkey", status: "verified", factor_type: "webauthn" }]);
    expect((await sessionClaims(page.context())).aal).toBe("aal2");

    await page.context().clearCookies();
    await logIn(page, user);
    await expect(page).toHaveURL(/\/en\/dashboard\/employer$/);
    await page.goto("/en/mfa");
    await expect(page.getByText("Use your passkey to continue.")).toBeVisible();
    await expect(page.getByLabel("Authentication code")).toHaveCount(0);
    await page.getByRole("button", { name: "Use your passkey" }).click();
    await expect(page).toHaveURL(/\/en\/dashboard\/employer$/);
    expect((await sessionClaims(page.context())).aal).toBe("aal2");

    await page.context().clearCookies();
    await page.goto(await generateRecoveryPath(user.email));
    await page.getByLabel("New password").fill("Another-Passw0rd-456");
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(page.getByText("Confirm the new password with your passkey.")).toBeVisible();
    await expect(page.getByLabel("Authenticator code")).toHaveCount(0);
    await page.getByRole("button", { name: "Confirm with your passkey" }).click();
    await expect(page).toHaveURL(/\/en\/dashboard\/employer$/);
  });
});
