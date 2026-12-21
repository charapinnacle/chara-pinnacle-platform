import { randomUUID } from "node:crypto";
import type { Page } from "@playwright/test";
import { agreementParts, agreementText, displayTitle } from "@/lib/validation/consents";

export const PASSWORD = "Valid-Passw0rd";
export const WORKER_LABEL = "Worker";
export const EMPLOYER_LABEL = "Employer";

export function newEmail(): string {
  return `e2e-${randomUUID()}@example.test`;
}

export function summary(page: Page) {
  return page.getByRole("alert").filter({ hasText: "There is a problem" });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The one box of the sign-up form: a sentence that starts with the documents accepted.
export function agreementBox(page: Page) {
  return page.getByRole("checkbox", { name: /^I accept the / });
}

// The sentence of the one box for the documents of a kind (the age wording of the database is a draft in the tests).
export function agreementSentence(documents: readonly { slug: string; title: string; version: number }[]): string {
  return agreementText(agreementParts(documents.map((document) => ({ ...document, publishedAt: "", changeSummary: "" })), null, "en"));
}

// A box of the consent page (a Google sign-up, a new version). The stored title keeps its DRAFT: prefix; the page shows the
// plain title.
export function documentBox(page: Page, title: string) {
  return page.getByRole("checkbox", {
    name: new RegExp(`^I (accept|have read) the ${escapeRegExp(displayTitle(title))}`),
  });
}

export const AGE_LABEL = "I confirm that I am at least 18 years old.";

export function ageBox(page: Page) {
  return page.getByRole("checkbox", { name: AGE_LABEL, exact: true });
}

export async function fillSignup(
  page: Page,
  {
    kind,
    email,
    password,
    agree = true,
  }: {
    kind: "worker" | "company";
    email: string;
    password: string;
    agree?: boolean;
  },
): Promise<void> {
  await page
    .getByRole("radio", { name: kind === "worker" ? WORKER_LABEL : EMPLOYER_LABEL })
    .check();
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  if (agree) await agreementBox(page).check();
}
