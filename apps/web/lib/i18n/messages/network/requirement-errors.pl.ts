import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-errors";

export default {
  list: "Nie udało się wczytać zapotrzebowań kadrowych",
  partners: "Nie udało się wczytać sugerowanych partnerów",
} satisfies Translation<typeof en>;
