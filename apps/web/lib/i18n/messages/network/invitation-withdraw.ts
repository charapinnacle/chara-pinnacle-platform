import { defineMessages } from "@/lib/i18n/messages";

// Withdrawing an invitation before a response (FR-O1 step Withdraw, AC10), after a confirmation.
export const en = {
  notWithdrawn: "The invitation was not withdrawn",
  withdraw: "Withdraw",
  withdrawOf: (name: string) => `Withdraw the invitation of ${name}`,
  title: (name: string) => `Withdraw the invitation of ${name}?`,
  body: (name: string) =>
    `${name} is told that the invitation was withdrawn and can no longer answer it. This cannot be undone, and the partner cannot be invited to this requirement again. A withdrawn invitation no longer counts against your plan.`,
  cancel: "Cancel",
  withdrawn: (name: string) => `The invitation of ${name} is withdrawn`,
  withdrawInvitation: "Withdraw invitation",
};

export const withdrawInvitationMessages = await defineMessages(en, {
  lt: () => import("./invitation-withdraw.lt"),
  ar: () => import("./invitation-withdraw.ar"),
  pl: () => import("./invitation-withdraw.pl"),
  cs: () => import("./invitation-withdraw.cs"),
  de: () => import("./invitation-withdraw.de"),
});
