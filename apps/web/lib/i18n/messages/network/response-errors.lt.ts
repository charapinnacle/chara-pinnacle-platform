import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-errors";

export default {
  myResponses: "Jūsų atsakymų nepavyko įkelti",
  response: "Atsakymo nepavyko įkelti",
  responses: "Atsakymų nepavyko įkelti",
  compared: "Atsakymų nepavyko palyginti",
} satisfies Translation<typeof en>;
