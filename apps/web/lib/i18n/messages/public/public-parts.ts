import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/public-parts.lt";
import ar from "#translations/public/public-parts.ar";
import pl from "#translations/public/public-parts.pl";
import cs from "#translations/public/public-parts.cs";
import de from "#translations/public/public-parts.de";

const B = BRAND_NAME;

// The parts of the public pages: the immigration notice, a plan card, and the details of the company read from the settings.
export const en = {
  noImmigrationAdvice: `${B} gives no immigration, visa or legal advice.`,
  readDisclaimer: "Read the disclaimer",
  recommended: "Recommended",
  perExclVat: (per: string) => `${per} excl. VAT`,
  priceOnRequest: "Price on request",
  detailsBeingCompleted: "These details are being completed.",
  settings: {
    legalEntity: "Legal entity",
    address: "Address",
    registrationNumber: "Registration number",
    vatId: "VAT ID",
    email: "Email",
    privacyContact: "Privacy contact",
    dataProtectionContact: "Data-protection contact",
  },
};

export const publicPartsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./public-parts.lt"),
  ar: () => import("./public-parts.ar"),
  pl: () => import("./public-parts.pl"),
  cs: () => import("./public-parts.cs"),
  de: () => import("./public-parts.de"),
});
