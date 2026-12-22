import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-logo";

export default {
  fileRule: "Obraz PNG, JPG lub WebP o rozmiarze do 1 MB, najlepiej kwadratowy.",
  chooseType: "Wybierz obraz PNG, JPG lub WebP.",
  tooLarge: "Wybierz obraz o rozmiarze do 1 MB.",
  notSaved: "Logo nie zostało zapisane",
  uploading: "Przesyłanie logo…",
  notSent: "Nie udało się wysłać obrazu. Spróbuj ponownie.",
  saved: "Logo zapisane",
  notRemoved: "Logo nie zostało usunięte",
  removed: "Logo usunięte",
  heading: "Logo firmy",
  shownOn: "Widoczne na stronie firmy i w katalogach.",
  replace: "Zmień logo",
  upload: "Prześlij logo",
  remove: "Usuń logo",
} satisfies Translation<typeof en>;
