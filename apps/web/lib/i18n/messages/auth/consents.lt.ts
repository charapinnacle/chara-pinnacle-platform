import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./consents";

export default {
  useAs: (brand: string) => `Noriu naudotis ${brand} kaip`,
  createMyAccount: "Sukurti mano paskyrą",
  tryAgain: "Bandyti dar kartą",
  saveFailed: "Nepavyko išsaugoti šio žingsnio. Bandykite dar kartą.",
  agreement: {
    accept: "Sutinku su: ",
    read: "perskaičiau: ",
    listComma: ", ",
    and: " ir ",
    clauseComma: "; ",
    clauseAnd: "; ",
    age: "patvirtinu, kad man yra bent 18 metų",
  },
  ageConfirmation: "Patvirtinu, kad man yra bent 18 metų.",
  agreementRequired: "Norėdami sukurti paskyrą, sutikite su sutartimis.",
  documentChanged: "Teisinis dokumentas pasikeitė. Įkelkite puslapį iš naujo, kad matytumėte dabartinę versiją.",
  acceptDocument: (title: string) => `Sutinku su dokumentu „${title}“`,
  readDocument: (title: string) => `Perskaičiau dokumentą „${title}“`,
  acceptRequired: (title: string) => `Norėdami tęsti, sutikite su dokumentu „${title}“.`,
  readRequired: (title: string) => `Norėdami tęsti, patvirtinkite, kad perskaitėte dokumentą „${title}“.`,
  ageRequired: "Norėdami sukurti paskyrą, patvirtinkite, kad jums yra 18 ar daugiau metų.",
  version: (version: string, date: string) => `Versija ${version} · ${date}`,
  fullTextOf: (title: string) => `– dokumentas „${title}“ (atsidaro naujame skirtuke)`,
  partnerDraftNotice:
    "Projektas – teisininkai dar nepatvirtino. Kai kurie toliau pateikti partnerių dokumentai yra projektai; sutinkate su rodoma versija.",
  englishOnly: "Dokumentai pateikti anglų kalba. Privalomas yra tekstas anglų kalba.",
  saving: "Išsaugoma...",
  couldNotSave: "Nepavyko išsaugoti atsakymo",
  couldNotSetUp: "Nepavyko paruošti paskyros",
  notSetUpYet: "Paskyros dar nepavyko paruošti.",
  updatedTitle: "Atnaujinti dokumentai",
  changedHeading: "Mūsų dokumentai pasikeitė",
  changedLead: "Norėdami tęsti, sutikite su dabartine kiekvieno toliau pateikto dokumento versija.",
  acceptAndContinue: "Sutikti ir tęsti",
} satisfies Translation<typeof en>;
