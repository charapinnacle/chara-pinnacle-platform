import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-status.lt";
import ar from "#translations/company/jobs-status.ar";
import pl from "#translations/company/jobs-status.pl";
import cs from "#translations/company/jobs-status.cs";
import de from "#translations/company/jobs-status.de";

// The status buttons of a vacancy: the limit prompt of a refused publish or reopen and the dialog that confirms a close or
// a fill. Also the error of the vacancy list, which the same part of the site loads.
export const en = {
  notChanged: "The status was not changed",
  allowanceUsed: (planName: string, limit: number) => `Your ${planName} plan has ${limit} of ${limit} free vacancies published.`,
  openInUse: (planName: string, used: number, limit: number) => `Your ${planName} plan has ${used} of ${limit} open vacancies in use.`,
  notOpened: "This vacancy was not opened.",
  makeRoom: "Pause or close another vacancy to make room, or <link>upgrade your plan</link>.",
  upgrade: "Upgrade your plan",
  stagesUnchanged: "Their stages do not change. <link>Review the applicants of this vacancy</link> to give each one a final update.",
  cancel: "Cancel",
  listNotLoaded: "The vacancies could not be loaded",
};

export const jobStatusMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-status.lt"),
  ar: () => import("./jobs-status.ar"),
  pl: () => import("./jobs-status.pl"),
  cs: () => import("./jobs-status.cs"),
  de: () => import("./jobs-status.de"),
});
