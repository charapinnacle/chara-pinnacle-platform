import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-forms";

export default {
  oneTrialRule: "Kiekvienam juridiniam asmeniui suteikiamas vienas nemokamas bandomasis laikotarpis.",
  loadError: "Nepavyko įkelti atsiskaitymo duomenų",
  manageBilling: "Tvarkyti atsiskaitymą",
  couldNotOpenBilling: "Nepavyko atidaryti atsiskaitymo",
  openingBilling: "Atidaromas atsiskaitymas...",
  checkout: {
    couldNotStart: "Nepavyko pradėti apmokėjimo",
    billingCountry: "Atsiskaitymo šalis",
    chooseCountry: "Pasirinkite šalį",
    vatId: "PVM mokėtojo kodas",
    vatIdHint: "Pavyzdžiui, DE123456789. Įveskite jį, registracijos numerį arba abu.",
    registrationNumber: "Įmonės registracijos numeris",
    continuing: "Pereinama prie mokėjimo...",
    continue: "Tęsti mokėjimą",
  },
  legalEntity: {
    couldNotSave: "Nepavyko išsaugoti identifikatoriaus",
    saved: "Identifikatorius išsaugotas",
    identifier: "Įmonės registracijos numeris arba PVM mokėtojo kodas",
    kind: "Identifikatoriaus tipas",
    chooseKind: "Pasirinkite tipą",
    saving: "Saugoma...",
    save: "Išsaugoti identifikatorių",
  },
  errors: {
    missingIdentifier: "Įveskite PVM mokėtojo kodą arba įmonės registracijos numerį.",
    badVatId: "Įveskite 2 raides ir po jų 6–12 raidžių arba skaitmenų; tarpai, taškai, brūkšneliai ir pasvirieji brūkšniai nepaisomi.",
    badRegistrationNumber: "Įveskite 4–32 raides arba skaitmenis; tarpai, taškai, brūkšneliai ir pasvirieji brūkšniai nepaisomi.",
    chooseBillingCountry: "Pasirinkite atsiskaitymo šalį.",
    acceptTerms: "Norėdami tęsti, sutikite su Prenumeratos ir atsiskaitymo sąlygomis.",
    chooseIdentifierKind: "Pasirinkite identifikatoriaus tipą.",
  },
} satisfies Translation<typeof en>;
