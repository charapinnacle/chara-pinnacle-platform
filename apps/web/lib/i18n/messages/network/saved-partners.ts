import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/saved-partners.lt";
import ar from "#translations/network/saved-partners.ar";
import pl from "#translations/network/saved-partners.pl";
import cs from "#translations/network/saved-partners.cs";
import de from "#translations/network/saved-partners.de";

// The saved partners of an employer: the page, its empty list and the page that replaces it when it fails.
export const en = {
  title: "Saved partners",
  description: "Recruitment and staffing companies your team saved, newest first. The partners never see who saved them.",
  emptyTitle: "No saved partners yet",
  emptyDescription: "Save partners from their profile to find them here.",
  findRecruitmentPartners: "Find Recruitment Partners",
  loadError: "Your saved partners could not be loaded",
};

export const savedPartnersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./saved-partners.lt"),
  ar: () => import("./saved-partners.ar"),
  pl: () => import("./saved-partners.pl"),
  cs: () => import("./saved-partners.cs"),
  de: () => import("./saved-partners.de"),
});
