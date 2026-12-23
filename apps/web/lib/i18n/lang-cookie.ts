import "server-only";
import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { asLocale, countryLocale, isLocale, type Locale } from "./locale";

const NAME = "chara_lang";
const LIFETIME_SECONDS = 365 * 24 * 60 * 60;
// Vercel sets it to the country of the connection and replaces any value a client sends; locally it is absent.
const COUNTRY_HEADER = "x-vercel-ip-country";

const options = () => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: env.NEXT_PUBLIC_SITE_URL.startsWith("https:"),
  path: "/",
  maxAge: LIFETIME_SECONDS,
});

// The language the person chose: by switching to it, or by signing up or logging in with it. It is kept for a year, and
// the addresses without a language (the site itself, the Google sign-in and the email confirmation, which come back on
// the auth callback) open in it.
export async function rememberLang(lang: Locale): Promise<void> {
  (await cookies()).set(NAME, lang, options());
}

export async function rememberedLang(): Promise<Locale> {
  return asLocale((await cookies()).get(NAME)?.value);
}

// The language of an address without one: the one the person chose, else the one of their country, else English.
export function preferredLang(request: NextRequest): Locale {
  const chosen = request.cookies.get(NAME)?.value;
  return chosen && isLocale(chosen) ? chosen : countryLocale(request.headers.get(COUNTRY_HEADER));
}

// Switching language is following a link from one of our pages in one language to a page in another (the language
// switcher); that language is kept as the choice. Not every page seen: while release_languages is off every page is
// English, and keeping that would outlast the release. Only a whole page the person opens counts: the switcher's links are
// plain ones, while the browser also fetches pages in the background. Next.js takes next-router-prefetch off the request
// before the proxy, so sec-fetch-dest tells them apart; a browser too old to send it still keeps its choice.
export function rememberSwitch(request: NextRequest, response: NextResponse): void {
  const lang = request.nextUrl.pathname.split("/")[1] ?? "";
  if (!isLocale(lang) || request.cookies.get(NAME)?.value === lang) return;
  if ((request.headers.get("sec-fetch-dest") ?? "document") !== "document" || request.headers.get("sec-purpose")?.includes("prefetch")) return;
  const from = URL.parse(request.headers.get("referer") ?? "");
  if (!from || from.origin !== request.nextUrl.origin) return;
  const previous = from.pathname.split("/")[1] ?? "";
  if (isLocale(previous) && previous !== lang) response.cookies.set(NAME, lang, options());
}
