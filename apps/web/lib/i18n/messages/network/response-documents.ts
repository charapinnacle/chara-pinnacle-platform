import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/response-documents.lt";
import ar from "#translations/network/response-documents.ar";
import pl from "#translations/network/response-documents.pl";
import cs from "#translations/network/response-documents.cs";
import de from "#translations/network/response-documents.de";

// The supporting PDFs of a response: attaching them in the form, following their scan, and opening them from a response.
export const en = {
  scan: { pending: "Being checked", skipped: "Ready", clean: "Ready", rejected: "Refused: not a valid PDF" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "The file could not be sent.",
  sendTimeout: (fileName: string) => `${fileName}: sending took too long, so it was stopped. Check your connection and try again.`,
  sendFailed: (fileName: string) => `${fileName}: the file could not be sent. Try again.`,
  sentChecking: (fileName: string) => `${fileName} was sent and is being checked.`,
  removed: (fileName: string) => `${fileName} was removed.`,
  notRemoved: "The document was not removed",
  notRemovedTryAgain: "The document was not removed. Try again.",
  legend: "Supporting documents (optional)",
  description: (limit: string) => `${limit}: PDF files of up to 15 MB each. Only the employer's members and your company can open them.`,
  attached: "Attached documents",
  remove: "Remove",
  sending: (fileName: string) => `Sending ${fileName}`,
  addFiles: "Add PDF files",
  stillChecking: "A file is still being checked. If this stays, remove it and add the file again.",
  checkAgain: "Check again",
  notOpened: "The document could not be opened",
  notOpenedTryAgain: "The document could not be opened. Try again.",
  none: "No supporting documents.",
  list: "Supporting documents",
  open: "Open",
};

export const responseDocumentMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-documents.lt"),
  ar: () => import("./response-documents.ar"),
  pl: () => import("./response-documents.pl"),
  cs: () => import("./response-documents.cs"),
  de: () => import("./response-documents.de"),
});
