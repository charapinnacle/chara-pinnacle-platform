import { describe, expect, it } from "vitest";
import { IDLE_LIMIT_SECONDS, loggedInAt, parseLastSeen, SESSION_LIMIT_SECONDS, sessionEnd } from "@/lib/session-policy";

const now = 2_000_000_000;

describe("the end of a session", () => {
  it("comes after 8 hours without a request", () => {
    const loggedIn = now - 2 * IDLE_LIMIT_SECONDS;
    expect(sessionEnd(now, loggedIn, now - IDLE_LIMIT_SECONDS)).toBeNull();
    expect(sessionEnd(now, loggedIn, now - IDLE_LIMIT_SECONDS - 1)).toBe("idle");
  });

  it("comes 7 days after the login, however active the person was", () => {
    expect(sessionEnd(now, now - SESSION_LIMIT_SECONDS, now)).toBeNull();
    expect(sessionEnd(now, now - SESSION_LIMIT_SECONDS - 1, now)).toBe("limit");
  });

  it("does not come right after a new login when the last request belongs to an earlier session", () => {
    expect(sessionEnd(now, now - 60, now - 2 * 24 * 60 * 60)).toBeNull();
    expect(sessionEnd(now, now - IDLE_LIMIT_SECONDS - 1, now - 2 * 24 * 60 * 60)).toBe("idle");
  });

  it("does not come for idling when the last request is unknown", () => {
    expect(sessionEnd(now, now - 3600, null)).toBeNull();
    expect(sessionEnd(now, null, null)).toBeNull();
  });
});

describe("the time of the login", () => {
  it("is the earliest authentication method, so a later two-step code does not restart it", () => {
    expect(loggedInAt([{ method: "password", timestamp: 100 }, { method: "totp", timestamp: 200 }])).toBe(100);
  });

  it("is unknown without methods", () => {
    expect(loggedInAt(undefined)).toBeNull();
    expect(loggedInAt([{ method: "password" }])).toBeNull();
  });
});

describe("the last-seen cookie", () => {
  it("is read as whole seconds only", () => {
    expect(parseLastSeen("1700000000")).toBe(1_700_000_000);
    expect(parseLastSeen(undefined)).toBeNull();
    expect(parseLastSeen("abc")).toBeNull();
    expect(parseLastSeen("-5")).toBeNull();
  });
});
