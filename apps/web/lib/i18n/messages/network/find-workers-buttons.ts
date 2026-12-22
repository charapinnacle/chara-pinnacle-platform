import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-buttons.lt";
import ar from "#translations/network/find-workers-buttons.ar";
import pl from "#translations/network/find-workers-buttons.pl";
import cs from "#translations/network/find-workers-buttons.cs";
import de from "#translations/network/find-workers-buttons.de";

// The buttons on a Find Workers card and on a full profile: Save or Remove, and Download of a document, with their toasts.
export const en = {
  notRemoved: "The worker was not removed",
  notSaved: "The worker was not saved",
  removeFromSaved: "Remove from saved",
  saveForRequirement: "Save for this requirement",
  save: "Save",
  removed: "Worker removed from saved",
  saved: "Worker saved",
  documentNotOpened: "The document was not opened",
  downloadStarting: "Your download is starting",
  download: "Download",
};

export const findWorkersButtonsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-buttons.lt"),
  ar: () => import("./find-workers-buttons.ar"),
  pl: () => import("./find-workers-buttons.pl"),
  cs: () => import("./find-workers-buttons.cs"),
  de: () => import("./find-workers-buttons.de"),
});
