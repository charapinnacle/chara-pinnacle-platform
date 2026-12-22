import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./corridors-errors";

export default {
  corridorsNotLoaded: "Die Arbeitskräftekorridore konnten nicht geladen werden",
  corridorNotLoaded: "Der Arbeitskräftekorridor konnte nicht geladen werden",
  networkNotLoaded: "Das Arbeitskräftenetzwerk konnte nicht geladen werden",
} satisfies Translation<typeof en>;
