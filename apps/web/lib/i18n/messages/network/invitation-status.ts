import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-status.lt";
import ar from "#translations/network/invitation-status.ar";
import pl from "#translations/network/invitation-status.pl";
import cs from "#translations/network/invitation-status.cs";
import de from "#translations/network/invitation-status.de";

// The status of an invitation to a requirement in words: as the employer reads it per partner (FR-O1 AC9, a viewed
// invitation is still unanswered), and as the invited partner reads it (NFR-U4).
export const en = {
  employer: {
    invited: "Invited",
    viewed: "Invited (seen)",
    accepted: "Accepted",
    declined: "Declined",
    responded: "Responded",
    withdrawn: "Withdrawn",
    expired: "Expired",
  },
  partner: {
    invited: "New",
    viewed: "Not answered",
    accepted: "Accepted",
    declined: "Declined",
    responded: "Responded",
    withdrawn: "Withdrawn by the employer",
    expired: "Expired",
  },
};

export const invitationStatusMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-status.lt"),
  ar: () => import("./invitation-status.ar"),
  pl: () => import("./invitation-status.pl"),
  cs: () => import("./invitation-status.cs"),
  de: () => import("./invitation-status.de"),
});
