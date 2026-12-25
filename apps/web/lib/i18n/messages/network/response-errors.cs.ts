import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-errors";

export default {
  myResponses: "Vaše nabídky se nepodařilo načíst",
  response: "Nabídku se nepodařilo načíst",
  responses: "Nabídky se nepodařilo načíst",
  compared: "Nabídky se nepodařilo porovnat",
} satisfies Translation<typeof en>;
