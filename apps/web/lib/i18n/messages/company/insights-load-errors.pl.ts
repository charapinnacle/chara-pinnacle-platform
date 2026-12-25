import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-load-errors";

export default {
  analytics: "Nie udało się wczytać twojej analityki",
  boosts: "Nie udało się wczytać wyróżnień",
  matches: "Nie udało się wczytać dopasowań",
} satisfies Translation<typeof en>;
