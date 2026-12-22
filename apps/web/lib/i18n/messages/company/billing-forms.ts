import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/billing-forms.lt";
import ar from "#translations/company/billing-forms.ar";
import pl from "#translations/company/billing-forms.pl";
import cs from "#translations/company/billing-forms.cs";
import de from "#translations/company/billing-forms.de";

// The billing forms in the browser: the checkout form, the identifier form, the button that opens the payment provider's
// portal and their validation, the trial rule they state, and the error page of the billing pages.
export const en = {
  oneTrialRule: "One free trial is granted for each legal entity.",
  loadError: "Billing details could not be loaded",
  manageBilling: "Manage billing",
  couldNotOpenBilling: "Could not open billing",
  openingBilling: "Opening billing...",
  checkout: {
    couldNotStart: "Could not start the checkout",
    billingCountry: "Billing country",
    chooseCountry: "Choose a country",
    vatId: "VAT ID",
    vatIdHint: "For example DE123456789. Enter it, or the registration number, or both.",
    registrationNumber: "Company registration number",
    continuing: "Continuing to payment...",
    continue: "Continue to payment",
  },
  legalEntity: {
    couldNotSave: "Could not save the identifier",
    saved: "Identifier saved",
    identifier: "Company registration number or VAT number",
    kind: "Type of identifier",
    chooseKind: "Choose a type",
    saving: "Saving...",
    save: "Save identifier",
  },
  errors: {
    missingIdentifier: "Enter a VAT ID or a company registration number.",
    badVatId: "Enter 2 letters followed by 6 to 12 letters or digits; spaces, dots, hyphens and slashes are ignored.",
    badRegistrationNumber: "Enter 4 to 32 letters or digits; spaces, dots, hyphens and slashes are ignored.",
    chooseBillingCountry: "Choose the billing country.",
    acceptTerms: "Accept the Subscription and Billing Terms to continue.",
    chooseIdentifierKind: "Choose the type of identifier.",
  },
};

export const billingFormsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./billing-forms.lt"),
  ar: () => import("./billing-forms.ar"),
  pl: () => import("./billing-forms.pl"),
  cs: () => import("./billing-forms.cs"),
  de: () => import("./billing-forms.de"),
});
