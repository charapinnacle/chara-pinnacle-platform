import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-thread.lt";
import ar from "#translations/network/messaging-thread.ar";
import pl from "#translations/network/messaging-thread.pl";
import cs from "#translations/network/messaging-thread.cs";
import de from "#translations/network/messaging-thread.de";

// The parts of a conversation the browser draws: the thread, the composer, the block control, the Message button of a
// context page and the list of the inbox.
export const en = {
  block: {
    blockFailed: "The conversation was not blocked",
    unblockFailed: "The conversation was not unblocked",
    unblocked: "Conversation unblocked",
    unblock: "Unblock conversation",
    block: "Block conversation",
    title: "Block this conversation?",
    body: (counterpart: string) =>
      `Neither you nor ${counterpart} can send messages here until you unblock it. The history stays readable for both sides, and ${counterpart} is not told who blocked it. To report a message, use Report next to it.`,
    cancel: "Cancel",
    blocked: "Conversation blocked",
  },
  thread: {
    earlierFailed: "The earlier messages could not be loaded",
    heading: "Messages",
    showEarlier: "Show earlier messages",
    log: (counterpart: string) => `Messages with ${counterpart}`,
    empty: "No messages yet. Write the first one below.",
    hiddenTitle: "Hidden by moderation.",
    hiddenBody: "The other side no longer sees this message.",
    seeReasons: "See the reasons and how to appeal",
    report: "Report",
    reportMessage: (sender: string, time: string) => `Report the message of ${sender}, ${time}`,
  },
  list: {
    label: "Conversations",
    closed: "Closed for new messages",
    nameWithUnread: (name: string, unread: number) => `${name}, ${unread} unread`,
    unread: (unread: number) => `${unread} unread`,
  },
  button: {
    openFailed: "The conversation could not be opened",
    message: "Message",
    messageTo: (recipient: string) => `Message ${recipient}`,
  },
  composer: {
    failure: "The message was not sent",
    form: "Write a message",
    label: (recipient: string) => `Message to ${recipient}`,
    keys: "Enter starts a new line; Ctrl+Enter sends.",
    askOwner: "Ask an owner or administrator to upgrade.",
    noFiles: "Files cannot be sent in messages. Documents are shared through the passport.",
    send: "Send",
  },
};

export const messagingThreadMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-thread.lt"),
  ar: () => import("./messaging-thread.ar"),
  pl: () => import("./messaging-thread.pl"),
  cs: () => import("./messaging-thread.cs"),
  de: () => import("./messaging-thread.de"),
});
