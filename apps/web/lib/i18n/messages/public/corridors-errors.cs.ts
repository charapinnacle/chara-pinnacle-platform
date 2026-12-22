import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./corridors-errors";

export default {
  corridorsNotLoaded: "Koridory pracovní síly se nepodařilo načíst",
  corridorNotLoaded: "Koridor pracovní síly se nepodařilo načíst",
  networkNotLoaded: "Síť pracovní síly se nepodařilo načíst",
} satisfies Translation<typeof en>;
