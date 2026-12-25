import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-logo";

export default {
  fileRule: "Obrázek PNG, JPG nebo WebP do 1 MB, nejlépe čtvercový.",
  chooseType: "Vyberte obrázek PNG, JPG nebo WebP.",
  tooLarge: "Vyberte obrázek do velikosti 1 MB.",
  notSaved: "Logo nebylo uloženo",
  uploading: "Nahrává se logo…",
  notSent: "Obrázek se nepodařilo odeslat. Zkuste to znovu.",
  saved: "Logo uloženo",
  notRemoved: "Logo nebylo odstraněno",
  removed: "Logo odstraněno",
  heading: "Logo společnosti",
  shownOn: "Zobrazuje se na stránce vaší společnosti a v adresářích.",
  replace: "Nahradit logo",
  upload: "Nahrát logo",
  remove: "Odstranit logo",
} satisfies Translation<typeof en>;
