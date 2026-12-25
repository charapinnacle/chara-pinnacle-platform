import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/worker/data-export.lt";
import ar from "#translations/worker/data-export.ar";
import pl from "#translations/worker/data-export.pl";
import cs from "#translations/worker/data-export.cs";
import de from "#translations/worker/data-export.de";

// A copy of the person's own data: the page, its exports and their states, and the refusals of the export actions. The
// file itself (JSON and README.txt) stays as the database writes it.
export const en = {
  title: "Download my data",
  sectionTitle: "A copy of your data",
  sectionDescription:
    "One file with the data we hold about you: your account, profile, documents, applications, consents, notifications and activity, in a machine-readable format (JSON).",
  readyAnnouncement: "Your data is ready to download.",
  couldNotRequest: "Could not request your data",
  takingAWhile: "Preparing your data is taking a while. We will email you when it is ready.",
  nextRequest: (date: string) => `You can ask for a new export from ${date}.`,
  confirmTitle: "Prepare a copy of your data?",
  confirmBody:
    "We put your data into one file. This can take a few minutes. We send you an email when it is ready, and you can then download it here for a few days.",
  cancel: "Cancel",
  preparingToast: "We are preparing your data",
  prepare: "Prepare my data",
  yourExports: "Your exports",
  noExports: "No exports yet",
  noExportsDescription: "A copy you ask for appears here when it is ready.",
  couldNotDownload: "Could not download your data",
  requestedOn: (date: string) => `Requested on ${date}`,
  availableUntil: (date: string) => `Available until ${date}`,
  failed: "Something went wrong while preparing this copy. Ask for a new one.",
  willEmail: "We will email you when it is ready.",
  downloadStarting: "Your download is starting",
  download: "Download",
  exportOf: (date: string) => `the export of ${date}`,
  states: { preparing: "Being prepared", ready: "Ready to download", expired: "Expired", failed: "Could not be prepared" },
  pending: "An export is already being prepared. We will email you when it is ready.",
  recent: "You asked for an export recently. Try again later.",
  notIncluded: (count: number) =>
    plural("en", count, {
      one: `${count} document was not included (see README.txt)`,
      other: `${count} documents were not included (see README.txt)`,
    }),
  unavailable: "Data exports are not available at the moment.",
  noLongerAvailable: "This export is no longer available. Ask for a new one.",
  tooManyFiles: "Too many files were opened in a short time. Wait a minute and try again.",
};

export const dataExportMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./data-export.lt"),
  ar: () => import("./data-export.ar"),
  pl: () => import("./data-export.pl"),
  cs: () => import("./data-export.cs"),
  de: () => import("./data-export.de"),
});
