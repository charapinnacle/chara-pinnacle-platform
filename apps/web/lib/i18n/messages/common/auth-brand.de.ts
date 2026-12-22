import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./auth-brand";

export default {
  tagline: "Das globale Arbeitskräftenetzwerk.",
  points: [
    "Arbeitskräfte haben einen CHARA Passport und bewerben sich in wenigen Schritten.",
    "Arbeitgeber veröffentlichen Stellen und prüfen Bewerbungen an einem Ort.",
    "Ihre Dokumente bleiben privat, bis Sie sie teilen.",
  ],
  footnote: "Arbeitskräfte zahlen nie. Jedes Mal, wenn ein Arbeitgeber eines Ihrer Dokumente öffnet, sehen Sie es.",
} satisfies Translation<typeof en>;
