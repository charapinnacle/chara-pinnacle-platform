import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings-forms";

export default {
  displayName: {
    notSaved: "Jūsų vardas neišsaugotas",
    saved: "Vardas išsaugotas",
    label: "Jūsų vardas",
    saving: "Išsaugoma...",
    save: "Išsaugoti",
    tooLong: "Naudokite ne daugiau kaip 100 simbolių.",
  },
  emailKinds: {
    notSaved: "El. laiškų pasirinkimai neišsaugoti",
    saved: "El. laiškų pasirinkimai išsaugoti",
    legend: "Kokius el. laiškus gauti",
    save: "Išsaugoti el. laiškų pasirinkimus",
  },
} satisfies Translation<typeof en>;
