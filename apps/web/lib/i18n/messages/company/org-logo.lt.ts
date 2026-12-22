import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-logo";

export default {
  fileRule: "PNG, JPG arba WebP paveikslėlis iki 1 MB; geriausiai tinka kvadratinis.",
  chooseType: "Pasirinkite PNG, JPG arba WebP paveikslėlį.",
  tooLarge: "Pasirinkite ne didesnį nei 1 MB paveikslėlį.",
  notSaved: "Logotipas neišsaugotas",
  uploading: "Įkeliamas logotipas…",
  notSent: "Paveikslėlio nepavyko išsiųsti. Bandykite dar kartą.",
  saved: "Logotipas išsaugotas",
  notRemoved: "Logotipas nepašalintas",
  removed: "Logotipas pašalintas",
  heading: "Įmonės logotipas",
  shownOn: "Rodomas jūsų įmonės puslapyje ir kataloguose.",
  replace: "Pakeisti logotipą",
  upload: "Įkelti logotipą",
  remove: "Pašalinti logotipą",
} satisfies Translation<typeof en>;
