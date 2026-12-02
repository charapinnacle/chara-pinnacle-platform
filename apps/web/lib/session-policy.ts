// When a session ends on its own (FR-A3): after 8 hours without a request, and 7 days after the person logged in, however
// active they were. Supabase enforces neither on the current plan, so the proxy does: the last request is kept in an
// httpOnly cookie, the time of the login is the earliest authentication method of the token (amr).
export const IDLE_LIMIT_SECONDS = 8 * 60 * 60;
export const SESSION_LIMIT_SECONDS = 7 * 24 * 60 * 60;
export const LAST_SEEN_COOKIE = "chara_seen";
// The cookie is rewritten at most this often, so most responses carry no Set-Cookie for it.
export const LAST_SEEN_REFRESH_SECONDS = 5 * 60;

export type SessionEnd = "idle" | "limit";

export function loggedInAt(amr: unknown): number | null {
  if (!Array.isArray(amr)) return null;
  const times = amr.map((entry) => (entry as { timestamp?: unknown })?.timestamp).filter((t): t is number => typeof t === "number");
  return times.length ? Math.min(...times) : null;
}

// A session without a last-seen cookie (one from before this check, or a browser that lost it) is not ended for idling.
// The cookie outlives a logout, so a last request from before the login belongs to an earlier session and counts as the
// login itself.
export function sessionEnd(now: number, signedInAt: number | null, lastSeen: number | null): SessionEnd | null {
  if (signedInAt !== null && now - signedInAt > SESSION_LIMIT_SECONDS) return "limit";
  if (lastSeen === null) return null;
  const lastActive = signedInAt === null ? lastSeen : Math.max(lastSeen, signedInAt);
  return now - lastActive > IDLE_LIMIT_SECONDS ? "idle" : null;
}

export function parseLastSeen(value: string | undefined): number | null {
  const seconds = Number(value);
  return Number.isSafeInteger(seconds) && seconds > 0 ? seconds : null;
}
