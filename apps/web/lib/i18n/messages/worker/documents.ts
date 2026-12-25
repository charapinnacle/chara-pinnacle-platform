import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/documents.lt";
import ar from "#translations/worker/documents.ar";
import pl from "#translations/worker/documents.pl";
import cs from "#translations/worker/documents.cs";
import de from "#translations/worker/documents.de";

// The documents of the CHARA Passport: the list, uploading, renaming and deleting a document, the dashboard's reminders
// and the refusals of the document actions.
export const en = {
  uploadCv: "Upload CV",
  addCertificate: "Add certificate",
  couldNotLoad: "Could not load your documents",
  notLoaded: "Your documents could not be loaded",
  retry: "Retry",
  emptyTitle: "You have not uploaded any documents yet",
  emptyDescription: "Upload your CV or add a certificate with the buttons above.",
  showMore: "Show more documents",
  caption: "Your documents, newest first",
  columns: { title: "Title", type: "Type", size: "Size", uploaded: "Uploaded", expires: "Expires", status: "Status" },
  actions: "Actions",
  couldNotDownload: "Could not download the file",
  downloadStarting: "Your download is starting",
  download: "Download",
  rename: "Rename",
  delete: "Delete",
  couldNotRename: "Could not rename the document",
  renamed: "Document renamed",
  newTitleFor: (title: string) => `New title for ${title}`,
  save: "Save",
  cancel: "Cancel",
  sendFailed: "The file could not be sent. Delete the unfinished upload from the list and try again.",
  couldNotUpload: "Could not upload the document",
  uploaded: "Document uploaded",
  uploadedAnnouncement: (name: string) => `Uploaded ${name}. We are checking the file.`,
  chooseType: "Choose a type",
  expiryOptional: "Expiry date (optional)",
  file: "File",
  fileHint: "PDF, JPG or PNG, up to 15 MB.",
  selectedFile: (name: string, size: string) => `Selected file: ${name} (${size})`,
  uploading: "Uploading...",
  upload: "Upload",
  couldNotDelete: "Could not delete the document",
  couldNotCheckShares: "Could not check where this document is shared",
  removedNotice: "The file is removed from your passport. This cannot be undone.",
  deleted: "Document deleted",
  deleteDocument: "Delete document",
  deleteTitle: (title: string) => `Delete ${title}?`,
  reminders: "Document reminders",
  farAhead: "Choose a date that is not too far ahead.",
  tooManyDocuments: "You have reached the maximum number of documents. Delete one before you add another.",
  tooManyChanges: "You have made too many changes today. Try again tomorrow.",
  noLongerExists: "This document no longer exists.",
  cannotDownload: "This file cannot be downloaded.",
};

export const documentMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./documents.lt"),
  ar: () => import("./documents.ar"),
  pl: () => import("./documents.pl"),
  cs: () => import("./documents.cs"),
  de: () => import("./documents.de"),
});
