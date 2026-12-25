import { isLocale, locales } from "@/lib/i18n/locale";

// The first segment after the language of every page that is not for search engines: what sits behind a login, the
// sign-in pages and the pages that tell a signed-in person no. The robots file lists them and the proxy marks their
// responses noindex; a test walks the route groups of the app so that a new private page cannot be left out.
export const privateSegments = [
  "admin",
  "appeals",
  "applications",
  "complaints",
  "confirm-email",
  "consent",
  "contact-requests",
  "dashboard",
  "following",
  "forbidden",
  "forgot-password",
  "invitations",
  "login",
  "messages",
  "mfa",
  "notifications",
  "onboarding",
  "org",
  "passport",
  "post-job",
  "reports",
  "reset-password",
  "saved",
  "settings",
  "signup",
  "submissions",
  "suspended",
  "verify-email",
] as const;

// The routes that have no language in the address.
const unprefixedPrivateSegments = ["auth", "api"] as const;

// Applying is private although it sits under the public address of the vacancy: /en/jobs/<id>/apply.
const APPLY_SEGMENT = "apply";

export function isPrivatePath(pathname: string): boolean {
  const [, first, second, third, fourth] = pathname.split("/");
  if ((unprefixedPrivateSegments as readonly string[]).includes(first)) return true;
  if (!isLocale(first)) return false;
  if ((privateSegments as readonly string[]).includes(second)) return true;
  return second === "jobs" && third !== undefined && fourth === APPLY_SEGMENT;
}

// * is a wildcard that the crawlers of the large search engines understand.
export const robotsDisallow: string[] = [
  ...locales.flatMap((lang) => [...privateSegments.map((segment) => `/${lang}/${segment}`), `/${lang}/jobs/*/${APPLY_SEGMENT}`]),
  ...unprefixedPrivateSegments.map((segment) => `/${segment}/`),
];
