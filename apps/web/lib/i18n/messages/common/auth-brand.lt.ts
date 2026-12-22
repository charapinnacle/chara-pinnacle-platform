import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./auth-brand";

export default {
  tagline: "Pasaulinis darbo jėgos tinklas.",
  points: [
    "Darbuotojai turi vieną CHARA Passport ir paraišką pateikia per kelis žingsnius.",
    "Darbdaviai skelbia darbo vietas ir vertina kandidatus viename sraute.",
    "Jūsų dokumentai lieka privatūs, kol nuspręsite jais pasidalyti.",
  ],
  footnote: "Darbuotojai niekada nemoka. Kiekvieną kartą, kai darbdavys atidaro jūsų dokumentą, tai matote.",
} satisfies Translation<typeof en>;
