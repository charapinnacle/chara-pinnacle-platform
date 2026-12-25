import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-errors";

export default {
  invitationsNotLoaded: "Kvietimų įkelti nepavyko",
  invitationNotLoaded: "Kvietimo įkelti nepavyko",
  responseFormNotLoaded: "Atsakymo formos įkelti nepavyko",
} satisfies Translation<typeof en>;
