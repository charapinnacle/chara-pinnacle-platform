import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-errors";

export default {
  workers: "Nie udało się wczytać pracowników",
  employers: "Nie udało się wczytać pracodawców",
  page: "Nie udało się wczytać strony",
} satisfies Translation<typeof en>;
