import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-refusals";

export default {
  skillsNotSaved: "Záznam je uložen, ale jeho dovednosti ne. Upravte záznam a přidejte je znovu.",
  releaseOff: "Dostupnost teď nelze změnit.",
  suspended: "Tato organizace je pozastavena, proto nelze měnit její dostupnost.",
  gone: "Tento záznam už neexistuje.",
  alreadyListed: "Toto povolání z této země už máte uvedené.",
  dateOutOfRange: "Vyberte datum v povoleném rozsahu.",
  searchUnavailable: "Dostupnou pracovní sílu teď nelze vyhledávat.",
} satisfies Translation<typeof en>;
