import { defineMessages } from "@/lib/i18n/messages";

// The button and the dialog that withdraw an application.
export const en = {
  button: "Withdraw application",
  dialogTitle: "Withdraw this application?",
  summary: (job: string, employer: string) => `Your application for ${job} at ${employer}.`,
  consequence: "The employer loses access to your documents immediately. You can apply again while the vacancy is open.",
  cancel: "Cancel",
  withdraw: "Withdraw",
  withdrawing: "Withdrawing",
  withdrawn: "Application withdrawn",
  notWithdrawn: "The application was not withdrawn",
};

export const withdrawApplicationMessages = await defineMessages(en, {
  lt: () => import("./withdraw-application.lt"),
  ar: () => import("./withdraw-application.ar"),
  pl: () => import("./withdraw-application.pl"),
  cs: () => import("./withdraw-application.cs"),
  de: () => import("./withdraw-application.de"),
});
