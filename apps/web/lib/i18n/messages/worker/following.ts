import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/following.lt";
import ar from "#translations/worker/following.ar";
import pl from "#translations/worker/following.pl";
import cs from "#translations/worker/following.cs";
import de from "#translations/worker/following.de";

// The companies a signed-in user follows.
export const en = {
  title: "Followed companies",
  description: "The companies you follow, newest first. The companies only see how many people follow them, never who.",
  emptyTitle: "You do not follow any companies yet",
  emptyWorker: "Follow a company from its page to hear about its new vacancies.",
  emptyOther: "Follow an employer from its page to hear about its new vacancies, or a partner from its profile to keep it at hand.",
  findPartners: "Find Recruitment Partners",
};

export const followingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./following.lt"),
  ar: () => import("./following.ar"),
  pl: () => import("./following.pl"),
  cs: () => import("./following.cs"),
  de: () => import("./following.de"),
});
