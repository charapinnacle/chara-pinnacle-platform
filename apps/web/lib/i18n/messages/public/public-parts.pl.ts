import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./public-parts";

const B = BRAND_NAME;

export default {
  noImmigrationAdvice: `${B} nie udziela porad imigracyjnych, wizowych ani prawnych.`,
  readDisclaimer: "Przeczytaj zastrzeżenie",
  recommended: "Polecany",
  perExclVat: (per: string) => `${per} bez VAT`,
  priceOnRequest: "Cena na zapytanie",
  detailsBeingCompleted: "Te dane są w trakcie uzupełniania.",
  settings: {
    legalEntity: "Podmiot prawny",
    address: "Adres",
    registrationNumber: "Numer rejestrowy",
    vatId: "Numer VAT",
    email: "E-mail",
    privacyContact: "Kontakt w sprawie prywatności",
    dataProtectionContact: "Kontakt w sprawie ochrony danych",
  },
} satisfies Translation<typeof en>;
