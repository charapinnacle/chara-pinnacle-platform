import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the invitations.
export const en = {
  invitationsNotLoaded: "The invitations could not be loaded",
  invitationNotLoaded: "The invitation could not be loaded",
  responseFormNotLoaded: "The response form could not be loaded",
};

export const invitationErrorMessages = await defineMessages(en, {
  lt: () => import("./invitation-errors.lt"),
  ar: () => import("./invitation-errors.ar"),
  pl: () => import("./invitation-errors.pl"),
  cs: () => import("./invitation-errors.cs"),
  de: () => import("./invitation-errors.de"),
});
