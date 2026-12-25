import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-forms";

export default {
  oneTrialRule: "Každý právní subjekt má nárok na jedno zkušební období zdarma.",
  loadError: "Fakturační údaje se nepodařilo načíst",
  manageBilling: "Spravovat fakturaci",
  couldNotOpenBilling: "Fakturaci se nepodařilo otevřít",
  openingBilling: "Otevírání fakturace...",
  checkout: {
    couldNotStart: "Platbu se nepodařilo zahájit",
    billingCountry: "Fakturační země",
    chooseCountry: "Vyberte zemi",
    vatId: "DIČ",
    vatIdHint: "Například DE123456789. Zadejte ho, registrační číslo, nebo obojí.",
    registrationNumber: "Registrační číslo společnosti",
    continuing: "Pokračování k platbě...",
    continue: "Pokračovat k platbě",
  },
  legalEntity: {
    couldNotSave: "Identifikátor se nepodařilo uložit",
    saved: "Identifikátor uložen",
    identifier: "Registrační číslo společnosti nebo DIČ",
    kind: "Typ identifikátoru",
    chooseKind: "Vyberte typ",
    saving: "Ukládání...",
    save: "Uložit identifikátor",
  },
  errors: {
    missingIdentifier: "Zadejte DIČ nebo registrační číslo společnosti.",
    badVatId: "Zadejte 2 písmena a za nimi 6 až 12 písmen nebo číslic; mezery, tečky, pomlčky a lomítka se ignorují.",
    badRegistrationNumber: "Zadejte 4 až 32 písmen nebo číslic; mezery, tečky, pomlčky a lomítka se ignorují.",
    chooseBillingCountry: "Vyberte fakturační zemi.",
    acceptTerms: "Pro pokračování přijměte Podmínky předplatného a fakturace.",
    chooseIdentifierKind: "Vyberte typ identifikátoru.",
  },
} satisfies Translation<typeof en>;
