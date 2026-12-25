import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./public-parts";

const B = BRAND_NAME;

export default {
  noImmigrationAdvice: `${B} bietet keine Einwanderungs-, Visa- oder Rechtsberatung.`,
  readDisclaimer: "Haftungsausschluss lesen",
  recommended: "Empfohlen",
  perExclVat: (per: string) => `${per} zzgl. MwSt.`,
  priceOnRequest: "Preis auf Anfrage",
  detailsBeingCompleted: "Diese Angaben werden noch ergänzt.",
  settings: {
    legalEntity: "Rechtsträger",
    address: "Anschrift",
    registrationNumber: "Registernummer",
    vatId: "USt-IdNr.",
    email: "E-Mail",
    privacyContact: "Kontakt für Fragen zur Privatsphäre",
    dataProtectionContact: "Datenschutzkontakt",
  },
} satisfies Translation<typeof en>;
