import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-licences.lt";
import ar from "#translations/network/workforce-licences.ar";
import pl from "#translations/network/workforce-licences.pl";
import cs from "#translations/network/workforce-licences.cs";
import de from "#translations/network/workforce-licences.de";

// The licences of the workforce profile: the list, the licence form with its evidence file and its field errors. A country
// parameter is the country's name, already in the page language.
export const en = {
  saveFailed: "Could not save the licence",
  fileNotSent: "The licence is saved, but the file was not sent. Edit the licence to upload the file again.",
  addLicence: "Add a licence",
  emptyTitle: "No licences added yet",
  emptyManage: "Add one for each country you work in.",
  emptyMember: "Your owner or an administrator adds the licences of your company.",
  listLabel: "Licences",
  expired: "Expired",
  issuingAuthority: "Issuing authority",
  licenceNumber: "Licence or registration number",
  validUntil: "Valid until",
  supportingDocument: "Supporting document",
  none: "None",
  staffOnly: `Seen only by ${BRAND_NAME} staff until verification is available`,
  edit: "Edit",
  delete: "Delete",
  download: "Download",
  theLicenceFor: (country: string) => ` the licence for ${country}`,
  theDocumentFor: (country: string) => ` the document for ${country}`,
  editTitle: "Edit the licence",
  deleteTitle: (country: string) => `Delete the licence for ${country}?`,
  licenceSaved: "Licence saved",
  fileNotSentTitle: "The file was not sent",
  formIntro: `The licence or registration your company holds in one country. Seen only by ${BRAND_NAME} staff until verification is available.`,
  country: "Country",
  chooseCountry: "Choose a country",
  noMatchingCountry: "No matching country",
  authorityPlaceholder: "For example, the labour ministry",
  documentOptional: "Supporting document (optional)",
  fileHintReplace: `PDF, JPG or PNG, up to 15 MB. A new file replaces the current one. Only ${BRAND_NAME} staff open it.`,
  fileHint: `PDF, JPG or PNG, up to 15 MB. Only ${BRAND_NAME} staff open it.`,
  currentDocumentKept: "Current document kept",
  chooseOrDrop: "Choose a file or drop it here",
  chooseAgain: (size: string) => `${size} · choose again to replace it`,
  chooseToReplace: (size: string) => `${size} · choose a file to replace it`,
  clickToBrowse: "Click to browse your files",
  confirmAccurate: "I confirm that this entry is accurate",
  cancel: "Cancel",
  saving: "Saving...",
  saveLicence: "Save licence",
  downloadFailed: "Could not download the file",
  downloadStarting: "Your download is starting",
  deleteFailed: "Could not delete the licence",
  deleteBody:
    "The entry is removed now. Its supporting document is kept out of reach for the retention period of replaced evidence, then deleted. This cannot be undone.",
  licenceDeleted: "Licence deleted",
  deleteLicence: "Delete licence",
  evidenceStatus: {
    pending: "Checking the file",
    skipped: "File received",
    clean: "File received",
    rejected: "The file was refused. Upload it again.",
  },
  errors: {
    plainText: "Use one line of plain text.",
    chooseCountry: "Choose a country.",
    countryFromList: "Choose a country from the list.",
    enterAuthority: "Enter the issuing authority.",
    authorityLength: (min: number, max: number) => `The issuing authority has ${min} to ${max} characters.`,
    enterNumber: "Enter the licence or registration number.",
    numberLength: (min: number, max: number) => `The number has ${min} to ${max} characters.`,
    enterValidUntil: "Enter the valid-until date.",
    confirmAccurate: "Confirm that this entry is accurate.",
    validDate: "Choose a valid date.",
    dateWithinYears: (years: number) => `Choose today or a later date, up to ${years} years ahead.`,
    numberFormat: (country: string) => `This does not match the usual format of licence numbers in ${country}`,
  },
};

export const workforceLicencesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-licences.lt"),
  ar: () => import("./workforce-licences.ar"),
  pl: () => import("./workforce-licences.pl"),
  cs: () => import("./workforce-licences.cs"),
  de: () => import("./workforce-licences.de"),
});
