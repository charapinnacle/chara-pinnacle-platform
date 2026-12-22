import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-commitment.lt";
import ar from "#translations/network/workforce-commitment.ar";
import pl from "#translations/network/workforce-commitment.pl";
import cs from "#translations/network/workforce-commitment.cs";
import de from "#translations/network/workforce-commitment.de";

// The employer-pays commitment (FR-J3) around its legal text, which stays English: the confirmation box, the line every
// partner page shows, why responses and submissions wait for it (AC4, FR-S4 AC7), the owner's dialog and form, and the
// refusals of the server action.
export const en = {
  label: "We charge workers no recruitment fees or related costs",
  required: "Please confirm the commitment to continue.",
  workersNeverPay: `Workers never pay fees to get a job through ${BRAND_NAME}`,
  blocked: {
    ownerOutdated:
      "The employer-pays commitment has changed. Accept the updated version so that your company can respond to job orders and submit candidates again.",
    owner: "Accept the employer-pays commitment so that your company can respond to job orders and submit candidates.",
    memberOutdated: "Your owner needs to accept the updated commitment before you can respond to job orders or submit candidates.",
    member: "Your owner needs to accept the employer-pays commitment before you can respond to job orders or submit candidates.",
  },
  draft: "Draft",
  version: (version: number, date: string) => `Version ${version} · ${date}`,
  whatChanged: "What changed:",
  fullTextOf: (title: string) => `of the ${title} (opens in a new tab)`,
  failureTitle: "Could not accept the commitment",
  saving: "Saving...",
  accept: "Accept the commitment",
  acceptAndContinue: "Accept and continue",
  accepted: "Commitment accepted",
  acceptedDescription: "Your company can respond to job orders and submit candidates again.",
  reviewAndAccept: "Review and accept",
  changedTitle: "The employer-pays commitment has changed",
  acceptTitle: "Accept the employer-pays commitment",
  meta: (title: string, version: number, date: string) => `${title}, version ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}, version ${version} · ${date} · Draft - not yet approved by legal counsel`,
  untilAccepted: "Until you accept it, your company cannot respond to job orders or submit candidates.",
  notNow: "Not now",
  releaseOff: "Registration for recruitment and staffing companies is not open at the moment.",
  suspended: "This organisation is suspended, so the commitment cannot be accepted.",
  changed: "The commitment has changed since this page was opened. Reload the page to read the current version.",
};

export const workforceCommitmentMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-commitment.lt"),
  ar: () => import("./workforce-commitment.ar"),
  pl: () => import("./workforce-commitment.pl"),
  cs: () => import("./workforce-commitment.cs"),
  de: () => import("./workforce-commitment.de"),
});
