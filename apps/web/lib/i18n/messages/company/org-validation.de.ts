import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-validation";

export default {
  identifierKinds: {
    registration_number: "Handelsregisternummer",
    vat_number: "USt-IdNr.",
    other: "Andere Kennung der juristischen Person",
  },
  enterLegalName: "Geben Sie den eingetragenen Namen Ihres Unternehmens ein.",
  legalNameTooShort: "Der eingetragene Name muss mindestens 2 Zeichen lang sein.",
  legalNameTooLong: "Der eingetragene Name darf höchstens 200 Zeichen lang sein.",
  displayNameTooLong: "Der Anzeigename darf höchstens 200 Zeichen lang sein.",
  chooseCountry: "Wählen Sie das Land Ihres Unternehmens.",
  chooseIndustry: "Wählen Sie die Branche Ihres Unternehmens.",
  industryTooLong: "Die Branche darf höchstens 80 Zeichen lang sein.",
  industryControl: "Die Branche darf keine Steuerzeichen enthalten.",
  websiteInvalid: "Geben Sie eine Webadresse ein, die mit http:// oder https:// beginnt.",
  chooseIdentifierKind: "Wählen Sie die Art der Kennung.",
  identifierTooLong: "Die Kennung darf höchstens 64 Zeichen lang sein.",
  identifierFormat: "Geben Sie 4 bis 32 Buchstaben oder Ziffern ein; Leerzeichen, Punkte, Bindestriche und Schrägstriche werden ignoriert.",
  describeIndustry: "Beschreiben Sie Ihre Branche in wenigen Worten.",
  descriptionTooLong: (max: number) => `Die Beschreibung darf höchstens ${max} Zeichen lang sein.`,
  descriptionControl: "Entfernen Sie die Steuerzeichen aus der Beschreibung.",
  descriptionTooShort: (min: number) => `Beschreiben Sie Ihr Unternehmen in mindestens ${min} Zeichen.`,
  enterIdentifier: "Geben Sie die Registernummer, die USt-IdNr. oder eine andere Kennung Ihres Unternehmens ein.",
  cityTooLong: "Der Ort darf höchstens 100 Zeichen lang sein.",
  cityControl: "Der Ort darf keine Steuerzeichen enthalten.",
} satisfies Translation<typeof en>;
