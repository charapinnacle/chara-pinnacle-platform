import { defineMessages } from "@/lib/i18n/messages";

// The saved partners of an employer: the page, its empty list and the page that replaces it when it fails.
export const en = {
  title: "Saved partners",
  description: "Recruitment and staffing companies your team saved, newest first. The partners never see who saved them.",
  emptyTitle: "No saved partners yet",
  emptyDescription: "Save partners from their profile to find them here.",
  findRecruitmentPartners: "Find Recruitment Partners",
  loadError: "Your saved partners could not be loaded",
};

export const savedPartnersMessages = await defineMessages(en, {
  lt: () => import("./saved-partners.lt"),
  ar: () => import("./saved-partners.ar"),
  pl: () => import("./saved-partners.pl"),
  cs: () => import("./saved-partners.cs"),
  de: () => import("./saved-partners.de"),
});
