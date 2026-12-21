import "server-only";
import { headers } from "next/headers";
import { pathLocale, type Locale } from "./locale";

// The language of the page a request is for, or came from for a Server Action, which posts to its page: the proxy puts the
// path in x-pathname for every request. A route outside the languages (/auth/callback) reads the default.
export async function requestLang(): Promise<Locale> {
  return pathLocale((await headers()).get("x-pathname") ?? "");
}
