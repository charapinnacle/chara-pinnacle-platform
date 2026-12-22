import { defineMessages } from "@/lib/i18n/messages";

// A candidate's request to delete their account, its cooling-off period and the refusals of the database.
export const en = {
  couldNotRequest: "Could not request the deletion",
  couldNotCancel: "Could not cancel the deletion",
  requested: (requestedOn: string, erasesOn: string) => `Deletion requested on ${requestedOn}. Your data will be erased on ${erasesOn}.`,
  inProgress: "The time to cancel is over and the erasure is in progress.",
  cancelled: "Deletion cancelled",
  cancelDeletion: "Cancel deletion",
  deleteAccount: "Delete account",
  confirmTitle: "Delete your account?",
  confirmBody: (days: number) =>
    `Your profile and documents will be erased in ${days} days. Your applications stay for employers, without your name. You can cancel at any time until then.`,
  cancel: "Cancel",
  requestedToast: "Deletion requested",
  requestDeletion: "Request deletion",
  coolingOffEnded: "The time to cancel is over. Your account is being erased.",
  rateLimited: "You have asked too often today. Try again tomorrow.",
  platformStaff: "Your account holds a platform role. Ask an administrator to remove it first.",
};

export const accountClosureMessages = await defineMessages(en, {
  lt: () => import("./account-closure.lt"),
  ar: () => import("./account-closure.ar"),
  pl: () => import("./account-closure.pl"),
  cs: () => import("./account-closure.cs"),
  de: () => import("./account-closure.de"),
});
