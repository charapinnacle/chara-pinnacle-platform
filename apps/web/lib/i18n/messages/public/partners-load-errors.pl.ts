import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-load-errors";

export default {
  profile: "Nie udało się wczytać profilu",
  recruitment: "Nie udało się wczytać partnerów rekrutacyjnych",
  staffing: "Nie udało się wczytać partnerów pracy tymczasowej",
} satisfies Translation<typeof en>;
