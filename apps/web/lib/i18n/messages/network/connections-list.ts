import { defineMessages } from "@/lib/i18n/messages";

// Save partner and Follow: the toggle buttons on a card, profile or page, and the rows of the saved partners and followed
// companies with their Remove (Unfollow).
export const en = {
  visitorFollow: "Follow",
  visitorLogInToFollow: "Log in to follow",
  toggle: {
    save: {
      on: "Saved",
      off: "Save partner",
      failure: "Your saved partners were not changed",
      added: (name: string) => `${name} saved`,
      removed: (name: string) => `${name} removed from your saved partners`,
    },
    follow: {
      on: "Following",
      off: "Follow",
      failure: "Your followed companies were not changed",
      added: (name: string) => `You follow ${name}`,
      removed: (name: string) => `You no longer follow ${name}`,
    },
  },
  rows: {
    saved: {
      remove: "Remove",
      at: "Saved",
      failure: "The partner was not removed",
      removed: (name: string) => `${name} removed from your saved partners`,
    },
    following: {
      remove: "Unfollow",
      at: "Followed",
      failure: "The company was not unfollowed",
      removed: (name: string) => `${name} is no longer followed`,
    },
  },
  nothingMore: "Nothing more on this page",
  backToFirst: "Back to the first page",
  nextPage: "Next page",
};

export const connectionListMessages = await defineMessages(en, {
  lt: () => import("./connections-list.lt"),
  ar: () => import("./connections-list.ar"),
  pl: () => import("./connections-list.pl"),
  cs: () => import("./connections-list.cs"),
  de: () => import("./connections-list.de"),
});
