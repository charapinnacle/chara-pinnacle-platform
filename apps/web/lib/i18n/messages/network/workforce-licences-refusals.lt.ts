import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-licences-refusals";

export default {
  releaseOff: "Šiuo metu licencijų keisti negalima.",
  suspended: "Ši organizacija sustabdyta, todėl jos licencijų keisti negalima.",
  gone: "Šios licencijos nebėra.",
  dateOutOfRange: "Pasirinkite šiandienos arba vėlesnę datą leistinose ribose.",
  numberFormatThisCountry: "Numeris neatitinka įprasto šios šalies licencijų numerių formato",
  duplicateNumber: "Šį numerį šiai šaliai jau pridėjote.",
  invalidFile: "Pasirinkite PDF, JPG arba PNG failą iki 15 MB.",
  notScanned: "Šio failo negalima atsisiųsti, kol jis nepatikrintas.",
  rateLimited: "Per trumpą laiką atidaryta per daug failų. Palaukite minutę ir bandykite dar kartą.",
} satisfies Translation<typeof en>;
