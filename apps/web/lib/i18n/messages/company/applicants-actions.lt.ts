import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-actions";

export default {
  notFound: "Šio kandidato rasti nepavyko.",
  notes: {
    readOnly: "Jūsų organizacija neturi aktyvaus mokamo plano, todėl pastabų pridėti negalima.",
    suspended: "Jūsų organizacijos veikla sustabdyta, todėl pastabų pridėti negalima.",
    invalid: "Pastabos išsaugoti nepavyko. Patikrinkite ją ir bandykite dar kartą.",
    rateLimited: "Šiandien atlikta per daug pakeitimų. Bandykite dar kartą rytoj.",
  },
  documents: {
    unavailable: "Šis dokumentas nebepasiekiamas.",
    notScanned: "Šis failas dar tikrinamas, todėl jo kol kas atidaryti negalima.",
  },
  stages: {
    alreadyMoved: "Šis kandidatas jau perkeltas. Įkelkite puslapį iš naujo, kad matytumėte dabartinį etapą",
    suspended: "Jūsų organizacijos veikla sustabdyta, todėl etapų keisti negalima.",
    readOnly: "Jūsų organizacija neturi aktyvaus mokamo plano, todėl etapų keisti negalima.",
    noShortlisting: "Jūsų planas neapima trumpojo sąrašo.",
    noteTooLong: "Pastaba per ilga.",
    notAllowedFrom: (stage: string) => `Neleidžiama iš etapo „${stage}“`,
    notAllowedFromCurrent: "Neleidžiama iš dabartinio etapo",
  },
  export: {
    notFound: "Nerasta",
    notInPlan: "Jūsų planas neapima CSV eksporto.",
    tooManyRows: "Per daug kandidatų, kad būtų galima eksportuoti iš karto. Filtruokite pagal etapą.",
  },
  csvHeader: ["Kandidatas", "Etapas", "Pateikta", "Užpildymas (%)", "Dokumentai"],
} satisfies Translation<typeof en>;
