import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-errors.lt";
import ar from "#translations/network/invitation-errors.ar";
import pl from "#translations/network/invitation-errors.pl";
import cs from "#translations/network/invitation-errors.cs";
import de from "#translations/network/invitation-errors.de";

// The titles of the error pages of the invitations.
export const en = {
  invitationsNotLoaded: "The invitations could not be loaded",
  invitationNotLoaded: "The invitation could not be loaded",
  responseFormNotLoaded: "The response form could not be loaded",
};

export const invitationErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-errors.lt"),
  ar: () => import("./invitation-errors.ar"),
  pl: () => import("./invitation-errors.pl"),
  cs: () => import("./invitation-errors.cs"),
  de: () => import("./invitation-errors.de"),
});
