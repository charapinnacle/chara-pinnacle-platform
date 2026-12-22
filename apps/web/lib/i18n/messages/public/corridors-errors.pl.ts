import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./corridors-errors";

export default {
  corridorsNotLoaded: "Nie udało się wczytać korytarzy kadrowych",
  corridorNotLoaded: "Nie udało się wczytać korytarza kadrowego",
  networkNotLoaded: "Nie udało się wczytać sieci kadrowej",
} satisfies Translation<typeof en>;
