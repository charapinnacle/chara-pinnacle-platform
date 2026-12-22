import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the corridors and the network: small, because each error page ships to the browser
// with every language.
export const corridorErrorMessages = defineMessages({
  en: {
    corridorsNotLoaded: "The workforce corridors could not be loaded",
    corridorNotLoaded: "The workforce corridor could not be loaded",
    networkNotLoaded: "The workforce network could not be loaded",
  },
  lt: {
    corridorsNotLoaded: "Darbo jėgos koridorių nepavyko įkelti",
    corridorNotLoaded: "Darbo jėgos koridoriaus nepavyko įkelti",
    networkNotLoaded: "Darbo jėgos tinklo nepavyko įkelti",
  },
  ar: {
    corridorsNotLoaded: "تعذّر تحميل ممرات القوى العاملة",
    corridorNotLoaded: "تعذّر تحميل ممر القوى العاملة",
    networkNotLoaded: "تعذّر تحميل شبكة القوى العاملة",
  },
  pl: {
    corridorsNotLoaded: "Nie udało się wczytać korytarzy kadrowych",
    corridorNotLoaded: "Nie udało się wczytać korytarza kadrowego",
    networkNotLoaded: "Nie udało się wczytać sieci kadrowej",
  },
  cs: {
    corridorsNotLoaded: "Koridory pracovní síly se nepodařilo načíst",
    corridorNotLoaded: "Koridor pracovní síly se nepodařilo načíst",
    networkNotLoaded: "Síť pracovní síly se nepodařilo načíst",
  },
  de: {
    corridorsNotLoaded: "Die Arbeitskräftekorridore konnten nicht geladen werden",
    corridorNotLoaded: "Der Arbeitskräftekorridor konnte nicht geladen werden",
    networkNotLoaded: "Das Arbeitskräftenetzwerk konnte nicht geladen werden",
  },
});
