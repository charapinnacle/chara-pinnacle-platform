import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/withdraw-application.lt";
import ar from "#translations/worker/withdraw-application.ar";
import pl from "#translations/worker/withdraw-application.pl";
import cs from "#translations/worker/withdraw-application.cs";
import de from "#translations/worker/withdraw-application.de";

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

export const withdrawApplicationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./withdraw-application.lt"),
  ar: () => import("./withdraw-application.ar"),
  pl: () => import("./withdraw-application.pl"),
  cs: () => import("./withdraw-application.cs"),
  de: () => import("./withdraw-application.de"),
});
