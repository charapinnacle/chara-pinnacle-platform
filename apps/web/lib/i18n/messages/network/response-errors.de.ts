import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-errors";

export default {
  myResponses: "Ihre Angebote konnten nicht geladen werden",
  response: "Das Angebot konnte nicht geladen werden",
  responses: "Die Angebote konnten nicht geladen werden",
  compared: "Die Angebote konnten nicht verglichen werden",
} satisfies Translation<typeof en>;
