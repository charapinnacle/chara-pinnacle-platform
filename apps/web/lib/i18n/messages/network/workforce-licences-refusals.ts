import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-licences-refusals.lt";
import ar from "#translations/network/workforce-licences-refusals.ar";
import pl from "#translations/network/workforce-licences-refusals.pl";
import cs from "#translations/network/workforce-licences-refusals.cs";
import de from "#translations/network/workforce-licences-refusals.de";

// What the licence Server Actions answer when they refuse a change, an upload or a download of the evidence.
export const en = {
  releaseOff: "Licences cannot be changed at the moment.",
  suspended: "This organisation is suspended, so its licences cannot be changed.",
  gone: "This licence no longer exists.",
  dateOutOfRange: "Choose today or a later date within the allowed range.",
  numberFormatThisCountry: "This does not match the usual format of licence numbers in this country",
  duplicateNumber: "You have already added this number for this country.",
  invalidFile: "Choose a PDF, JPG or PNG file of up to 15 MB.",
  notScanned: "This file cannot be downloaded until it has been checked.",
  rateLimited: "Too many files were opened in a short time. Wait a minute and try again.",
};

export const workforceLicencesRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-licences-refusals.lt"),
  ar: () => import("./workforce-licences-refusals.ar"),
  pl: () => import("./workforce-licences-refusals.pl"),
  cs: () => import("./workforce-licences-refusals.cs"),
  de: () => import("./workforce-licences-refusals.de"),
});
