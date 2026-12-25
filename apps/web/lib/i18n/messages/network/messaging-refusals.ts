import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-refusals.lt";
import ar from "#translations/network/messaging-refusals.ar";
import pl from "#translations/network/messaging-refusals.pl";
import cs from "#translations/network/messaging-refusals.cs";
import de from "#translations/network/messaging-refusals.de";

// The refusals of the messaging server actions: sending, opening a conversation, blocking and unblocking one.
export const en = {
  releaseOff: "Messages are not available at the moment.",
  send: {
    closed: "This conversation is closed for new messages.",
    orgSuspended: "No new messages can be sent while an organisation in this conversation is suspended.",
    aal2Required: "Confirm two-step verification again, then send the message.",
    forbidden: "You can no longer send messages in this conversation.",
    rateLimited: "You sent many messages in a short time. Wait a minute, then send this one again.",
    invalid: "Check the message: it is empty, too long or has special characters.",
  },
  open: {
    closed: "A conversation cannot be started here any more.",
    orgSuspended: "No conversation can be started while an organisation is suspended.",
    forbidden: "You cannot start a conversation here.",
  },
  block: {
    alreadyClosed: "This conversation is already closed for new messages.",
    notBlocked: "This conversation is not blocked.",
    onlyBlocker: "Only the person who blocked this conversation can unblock it.",
    rateLimited: "You made many changes today. Try again tomorrow.",
  },
};

export const messagingRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-refusals.lt"),
  ar: () => import("./messaging-refusals.ar"),
  pl: () => import("./messaging-refusals.pl"),
  cs: () => import("./messaging-refusals.cs"),
  de: () => import("./messaging-refusals.de"),
});
