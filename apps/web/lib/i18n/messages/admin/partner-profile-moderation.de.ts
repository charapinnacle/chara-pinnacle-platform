import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-profile-moderation";

export default {
  statementOfReasons: "Begründung",
  hideHint: (counter: string) =>
    `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Der Inhaber und die Administratoren erhalten sie mit dem Hinweis auf den Widerspruch.`,
  showHint: (counter: string) => `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Der Inhaber und die Administratoren erhalten sie.`,
  hide: "Partnerprofil ausblenden",
  show: "Partnerprofil wieder anzeigen",
  hidden: "Das Partnerprofil ist ausgeblendet",
  shown: "Das Partnerprofil wird wieder angezeigt",
  failure: "Die Entscheidung wurde nicht gespeichert",
} satisfies Translation<typeof en>;
