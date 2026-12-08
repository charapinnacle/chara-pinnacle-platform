import { prerender } from "react-dom/static";
import { describe, expect, it, vi } from "vitest";

const requestsMock = vi.hoisted(() => vi.fn(async () => [{ id: "r1" }, { id: "r2" }]));

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/components/passport/completeness-card", () => ({ CompletenessCard: () => null }));
vi.mock("@/components/dashboard/availability-card", () => ({ AvailabilityCard: () => null }));
vi.mock("@/components/documents/document-reminders", () => ({ DocumentReminders: () => null }));
vi.mock("@/lib/dal/applications", () => ({ getMyStageCounts: async () => ({}), getRecentApplications: async () => [] }));
vi.mock("@/lib/dal/connections", () => ({ countFollowedCompanies: async () => 0 }));
vi.mock("@/lib/dal/contact-requests", () => ({ getMyContactRequestCounts: async () => ({}) }));
vi.mock("@/lib/dal/saved-jobs", () => ({ countSavedJobs: async () => 0 }));
vi.mock("@/lib/dal/worker-visibility", () => ({ getMyCard: async () => null }));
vi.mock("@/lib/dal/submissions", () => ({ listMySubmissionRequests: requestsMock }));

const { WorkerDashboard } = await import("@/components/dashboard/worker-dashboard");

const html = async (submissions: boolean) => {
  const { prelude } = await prerender(
    <WorkerDashboard
      lang="en"
      completeness={{ percent: 50, items: [], next: null }}
      availability={null}
      availableFrom={null}
      reminders={[]}
      today="2026-12-08"
      network={false}
      findWorkers={false}
      submissions={submissions}
    />,
  );
  return (await new Response(prelude).text()).replace(/<!-- -->|<!--\/?\$-->/g, "");
};

describe("worker dashboard submission requests (FR-O4)", () => {
  it("counts the requests waiting for an answer and links to them while candidate submissions are released", async () => {
    const page = await html(true);
    expect(page).toContain('href="/en/submissions"');
    expect(page).toContain('aria-label="Submission requests Waiting for your answer: 2"');
  });

  it("shows nothing about them before the release", async () => {
    requestsMock.mockClear();
    expect(await html(false)).not.toContain("Submission requests");
    expect(requestsMock).not.toHaveBeenCalled();
  });
});
