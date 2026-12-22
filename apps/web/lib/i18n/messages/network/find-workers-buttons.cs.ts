import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-buttons";

export default {
  notRemoved: "Pracovník nebyl odebrán",
  notSaved: "Pracovník nebyl uložen",
  removeFromSaved: "Odebrat z uložených",
  saveForRequirement: "Uložit pro tento požadavek",
  save: "Uložit",
  removed: "Pracovník odebrán z uložených",
  saved: "Pracovník uložen",
  documentNotOpened: "Dokument se nepodařilo otevřít",
  downloadStarting: "Stahování začíná",
  download: "Stáhnout",
} satisfies Translation<typeof en>;
