import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The real client over a stubbed network, so that the test sees the order the database is asked for. As the database does,
// the stub refuses to sort by the status of an organisation that the query does not select.
const requests: URL[] = [];
const supabase = createClient("http://supabase.test", "key", {
  global: {
    fetch: async (input) => {
      const url = new URL(String(input));
      requests.push(url);
      const { order, select } = Object.fromEntries(url.searchParams);
      if (order?.includes("organizations(status)") && !/organizations\([^)]*\bstatus\b/.test(select)) {
        return Response.json({ code: "42703", message: "column status does not exist" }, { status: 400 });
      }
      const rows = url.pathname.endsWith("/profiles")
        ? [{ account_kind: "company", status: "active" }]
        : [{ role: "member", organizations: { slug: "active-staffing", type: "staffing_company", status: "active" } }];
      return Response.json(rows);
    },
  },
});

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => supabase }));
vi.mock("@/lib/supabase/proxy", () => ({
  updateSession: async () => ({ response: NextResponse.next(), supabase, userId: "user", ended: null }),
}));

const { getMyOrganizations } = await import("@/lib/dal/organizations");
const { proxy } = await import("../../proxy");

const membershipOrder = () =>
  requests.find(({ pathname }) => pathname.endsWith("/organization_members"))?.searchParams.get("order");

beforeEach(() => {
  requests.length = 0;
});

describe("the organisation a person starts in is an active one before a suspended one, then the oldest membership", () => {
  it("in the list every page reads", async () => {
    await getMyOrganizations("user");
    expect(membershipOrder()).toBe("organizations(status).asc,accepted_at.asc");
  });

  it("in the redirect of a signed-in person who opens the login page", async () => {
    const response = await proxy(new NextRequest("http://localhost:3100/en/login"));
    expect(membershipOrder()).toBe("organizations(status).asc,accepted_at.asc");
    expect(response.headers.get("location")).toBe("http://localhost:3100/en/dashboard/staffing?org=active-staffing");
  });
});
