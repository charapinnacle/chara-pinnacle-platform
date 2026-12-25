import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./public-parts";

const B = BRAND_NAME;

export default {
  noImmigrationAdvice: `${B} neposkytuje imigrační, vízové ani právní poradenství.`,
  readDisclaimer: "Přečtěte si prohlášení o vyloučení odpovědnosti",
  recommended: "Doporučeno",
  perExclVat: (per: string) => `${per} bez DPH`,
  priceOnRequest: "Cena na vyžádání",
  detailsBeingCompleted: "Tyto údaje se doplňují.",
  settings: {
    legalEntity: "Právnická osoba",
    address: "Adresa",
    registrationNumber: "Registrační číslo",
    vatId: "DIČ",
    email: "E-mail",
    privacyContact: "Kontakt pro otázky soukromí",
    dataProtectionContact: "Kontakt pro ochranu osobních údajů",
  },
} satisfies Translation<typeof en>;
