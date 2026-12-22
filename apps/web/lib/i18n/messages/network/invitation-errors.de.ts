import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-errors";

export default {
  invitationsNotLoaded: "Die Einladungen konnten nicht geladen werden",
  invitationNotLoaded: "Die Einladung konnte nicht geladen werden",
  responseFormNotLoaded: "Das Angebotsformular konnte nicht geladen werden",
} satisfies Translation<typeof en>;
