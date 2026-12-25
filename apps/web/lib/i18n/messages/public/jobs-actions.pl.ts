import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  applyNow: "Aplikuj teraz",
  saveJob: "Zapisz ofertę",
  saved: "Zapisano",
  savedToast: "Oferta pracy zapisana",
  removedToast: "Oferta pracy usunięta z zapisanych",
  notChanged: "Twoje zapisane oferty pracy nie zostały zmienione",
} satisfies Translation<typeof en>;
