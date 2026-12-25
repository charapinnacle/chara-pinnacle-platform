import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./public-parts";

const B = BRAND_NAME;

export default {
  noImmigrationAdvice: `${B} neteikia imigracijos, vizų ar teisinių konsultacijų.`,
  readDisclaimer: "Skaityti atsakomybės apribojimą",
  recommended: "Rekomenduojama",
  perExclVat: (per: string) => `${per} be PVM`,
  priceOnRequest: "Kaina pagal užklausą",
  detailsBeingCompleted: "Šie duomenys dar pildomi.",
  settings: {
    legalEntity: "Juridinis asmuo",
    address: "Adresas",
    registrationNumber: "Registracijos numeris",
    vatId: "PVM mokėtojo kodas",
    email: "El. paštas",
    privacyContact: "Kontaktas privatumo klausimais",
    dataProtectionContact: "Kontaktas duomenų apsaugos klausimais",
  },
} satisfies Translation<typeof en>;
