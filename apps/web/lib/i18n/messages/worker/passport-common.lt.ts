import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-common";

export default {
  chooseCountry: "Pasirinkite šalį",
  saving: "Išsaugoma...",
  cancel: "Atšaukti",
  edit: "Redaguoti",
  remove: "Pašalinti",
  removeQuestion: (name: string) => `Pašalinti „${name}“?`,
  removedFromPassport: "Įrašas bus pašalintas iš jūsų CHARA Passport. Vėliau galėsite jį pridėti iš naujo.",
  couldNotRemove: "Nepavyko pašalinti",
  optional: "Neprivaloma.",
} satisfies Translation<typeof en>;
