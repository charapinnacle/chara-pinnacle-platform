import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-validation";

export default {
  identifierKinds: {
    registration_number: "Įmonės registracijos numeris",
    vat_number: "PVM mokėtojo kodas",
    other: "Kitas juridinio asmens identifikatorius",
  },
  enterLegalName: "Įveskite juridinį įmonės pavadinimą.",
  legalNameTooShort: "Juridinį pavadinimą turi sudaryti bent 2 simboliai.",
  legalNameTooLong: "Juridinis pavadinimas negali būti ilgesnis nei 200 simbolių.",
  displayNameTooLong: "Rodomas pavadinimas negali būti ilgesnis nei 200 simbolių.",
  chooseCountry: "Pasirinkite įmonės šalį.",
  chooseIndustry: "Pasirinkite įmonės veiklos sritį.",
  industryTooLong: "Veiklos sritis negali būti ilgesnė nei 80 simbolių.",
  industryControl: "Veiklos srityje negali būti valdymo simbolių.",
  websiteInvalid: "Įveskite interneto adresą, prasidedantį http:// arba https://.",
  chooseIdentifierKind: "Pasirinkite identifikatoriaus tipą.",
  identifierTooLong: "Identifikatorius negali būti ilgesnis nei 64 simboliai.",
  identifierFormat: "Įveskite nuo 4 iki 32 raidžių arba skaitmenų; tarpai, taškai, brūkšneliai ir pasvirieji brūkšniai nepaisomi.",
  describeIndustry: "Keliais žodžiais apibūdinkite savo veiklos sritį.",
  descriptionTooLong: (max: number) => `Aprašymas negali būti ilgesnis nei ${max} simbolių.`,
  descriptionControl: "Pašalinkite iš aprašymo valdymo simbolius.",
  descriptionTooShort: (min: number) => `Aprašykite savo įmonę bent ${min} simbolių tekstu.`,
  enterIdentifier: "Įveskite įmonės registracijos numerį, PVM mokėtojo kodą arba kitą identifikatorių.",
  cityTooLong: "Miesto pavadinimas negali būti ilgesnis nei 100 simbolių.",
  cityControl: "Miesto pavadinime negali būti valdymo simbolių.",
} satisfies Translation<typeof en>;
