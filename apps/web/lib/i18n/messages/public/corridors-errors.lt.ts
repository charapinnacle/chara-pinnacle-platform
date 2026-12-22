import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./corridors-errors";

export default {
  corridorsNotLoaded: "Darbo jėgos koridorių nepavyko įkelti",
  corridorNotLoaded: "Darbo jėgos koridoriaus nepavyko įkelti",
  networkNotLoaded: "Darbo jėgos tinklo nepavyko įkelti",
} satisfies Translation<typeof en>;
