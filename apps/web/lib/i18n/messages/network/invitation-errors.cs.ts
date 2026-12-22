import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-errors";

export default {
  invitationsNotLoaded: "Pozvánky se nepodařilo načíst",
  invitationNotLoaded: "Pozvánku se nepodařilo načíst",
  responseFormNotLoaded: "Formulář nabídky se nepodařilo načíst",
} satisfies Translation<typeof en>;
