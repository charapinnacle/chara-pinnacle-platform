import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings-forms";

export default {
  displayName: {
    notSaved: "Vaše jméno nebylo uloženo",
    saved: "Jméno uloženo",
    label: "Vaše jméno",
    saving: "Ukládání...",
    save: "Uložit",
    tooLong: "Použijte nejvýše 100 znaků.",
  },
  emailKinds: {
    notSaved: "Volby e-mailů nebyly uloženy",
    saved: "Volby e-mailů uloženy",
    legend: "E-maily, které chcete dostávat",
    save: "Uložit volby e-mailů",
  },
} satisfies Translation<typeof en>;
