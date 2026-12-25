import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-company-page";

export default {
  failed: "Die Unternehmensseite wurde nicht geändert",
  live: "Ihre Unternehmensseite ist online",
  view: "Unternehmensseite ansehen",
  off: "Ihre Unternehmensseite ist ausgeschaltet",
  offDescription: "Stellenseiten zeigen Ihren Firmennamen ohne Link.",
  publicPage: "Öffentliche Unternehmensseite",
  confirmTitle: "Öffentliche Unternehmensseite einschalten?",
  turnOffAnyTime: "Sie können sie jederzeit ausschalten; die Seite verschwindet dann sofort.",
  cancel: "Abbrechen",
  turnOn: "Einschalten",
} satisfies Translation<typeof en>;
