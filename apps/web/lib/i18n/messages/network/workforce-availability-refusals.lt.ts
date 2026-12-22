import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-refusals";

export default {
  skillsNotSaved: "Skelbimas išsaugotas, bet jo įgūdžiai – ne. Redaguokite skelbimą ir pridėkite juos dar kartą.",
  releaseOff: "Šiuo metu prieinamumo keisti negalima.",
  suspended: "Ši organizacija sustabdyta, todėl jos prieinamumo keisti negalima.",
  gone: "Šio skelbimo nebėra.",
  alreadyListed: "Šią profesiją iš šios šalies jau esate nurodę.",
  dateOutOfRange: "Pasirinkite datą leistinose ribose.",
  searchUnavailable: "Šiuo metu prieinamos darbo jėgos ieškoti negalima.",
} satisfies Translation<typeof en>;
