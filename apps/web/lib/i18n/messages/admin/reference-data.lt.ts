import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./reference-data";

export default {
  name: "Pavadinimas",
  searchWords: "Paieškos žodžiai",
  edit: "Redaguoti",
  editTitle: (name: string) => `Redaguoti: ${name}`,
  saved: (name: string) => `Išsaugota: ${name}`,
  none: "Nėra",
  actions: "Veiksmai",
  errors: {
    nameTooShort: "Pavadinimą turi sudaryti bent 2 simboliai.",
    nameTooLong: "Pavadinimas negali būti ilgesnis nei 120 simbolių.",
    nameControl: "Pavadinime negali būti valdymo simbolių.",
    tooManyWords: (max: number) => `Įveskite ne daugiau kaip ${max} paieškos žodžių.`,
    wordTooLong: (max: number) => `Kiekvienas paieškos žodis gali būti ne ilgesnis nei ${max} simb.`,
    nameLength: "Įveskite pavadinimą nuo 2 iki 120 simbolių.",
  },
  industries: {
    title: "Pramonės šakos",
    intro:
      "Pramonės šakos, iš kurių renkasi įmonės, darbo skelbimai ir kandidatai. Pakeitimas iš karto matomas visuose pramonės šakų sąrašuose ir įrašomas į audito žurnalą.",
    failure: "Pramonės šaka neišsaugota",
    add: "Pridėti pramonės šaką",
    addTitle: "Nauja pramonės šaka",
    nameHint: "Taip, kaip ją rodo kiekvienas pramonės šakų sąrašas.",
    wordsHint: "Atskirti kableliais, pavyzdžiui, logistika, krovinių gabenimas, sandėlis. Įvedus bet kurį iš jų randama ši pramonės šaka.",
    save: "Išsaugoti pramonės šaką",
    listDescription: "Kiekviena pramonės šaka randama pagal pavadinimą ir paieškos žodžius.",
    industry: "Pramonės šaka",
    otherTitle: "Nurodyta prie „Kita“",
    otherDescription:
      "Ką įmonės įrašė pasirinkusios „Kita“. Jei pavadinimas kartojasi dažnai, pridėkite paieškos žodį prie pramonės šakos arba pridėkite naują pramonės šaką.",
    noOther: "Dar nė viena įmonė nepasirinko „Kita“",
    companies: "Įmonės",
    nameTaken: "Kita pramonės šaka jau turi šį pavadinimą.",
    limitReached: "Daugiau pramonės šakų pridėti negalima: visi keturi laisvi kodai jau naudojami.",
  },
  occupations: {
    title: "Profesijos",
    intro:
      "Profesijos, iš kurių renkasi kandidatai, darbo skelbimai ir partneriai, po vieną kiekvienai ISCO-08 grupei. Kad žmonių įvedamas pareigų pavadinimas rastų savo profesiją, pridėkite jį kaip paieškos žodį. Pakeitimas iš karto matomas visuose profesijų sąrašuose ir įrašomas į audito žurnalą.",
    failure: "Profesija neišsaugota",
    nameHint: "Taip, kaip ją rodo kiekvienas profesijų sąrašas.",
    wordsHint: "Atskirti kableliais, pavyzdžiui, DevOps, backend, full stack. Įvedus bet kurį iš jų randama ši profesija.",
    save: "Išsaugoti profesiją",
    find: "Rasti profesiją",
    findHint: "Pavadinimo dalis, paieškos žodis arba kodas.",
    noMatch: "Atitinkančių profesijų nėra",
    occupation: "Profesija",
    code: "Kodas",
    nameTaken: "Kita profesija jau turi šį pavadinimą.",
  },
} satisfies Translation<typeof en>;
