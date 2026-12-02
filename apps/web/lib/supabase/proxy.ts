import type { Database } from "@chara-pinnacle/db-types";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { env } from "@/lib/env";
import {
  LAST_SEEN_COOKIE,
  LAST_SEEN_REFRESH_SECONDS,
  loggedInAt,
  parseLastSeen,
  SESSION_LIMIT_SECONDS,
  sessionEnd,
} from "@/lib/session-policy";
import { sessionCookieOptions } from "@/lib/supabase/cookie-options";

export async function updateSession(
  request: NextRequest,
  requestHeaders: Headers,
) {
  let response = NextResponse.next({ request: { headers: requestHeaders } });
  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          requestHeaders.set("cookie", request.headers.get("cookie") ?? "");
          response = NextResponse.next({
            request: { headers: requestHeaders },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, sessionCookieOptions(options)),
          );
          Object.entries(headers).forEach(([key, value]) =>
            response.headers.set(key, value),
          );
        },
      },
    },
  );
  // Nothing may run between client creation and this call: it verifies the JWT
  // against the JWKS and refreshes an expired session into the cookies above.
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims.sub ?? null;
  if (!userId) return { response, supabase, userId, ended: null };

  const now = Math.floor(Date.now() / 1000);
  const lastSeen = parseLastSeen(request.cookies.get(LAST_SEEN_COOKIE)?.value);
  const ended = sessionEnd(now, loggedInAt(data?.claims.amr), lastSeen);
  if (ended) {
    // Revokes the session and clears its cookies through setAll, which replaces the response.
    await supabase.auth.signOut({ scope: "local" });
    response.cookies.set(LAST_SEEN_COOKIE, "", { path: "/", maxAge: 0 });
    return { response, supabase, userId: null, ended };
  }
  if (lastSeen === null || now - lastSeen >= LAST_SEEN_REFRESH_SECONDS) {
    response.cookies.set(LAST_SEEN_COOKIE, String(now), {
      httpOnly: true,
      sameSite: "lax",
      secure: env.NEXT_PUBLIC_SITE_URL.startsWith("https:"),
      path: "/",
      maxAge: SESSION_LIMIT_SECONDS,
    });
  }
  return { response, supabase, userId, ended: null };
}
