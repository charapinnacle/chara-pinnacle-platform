import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-workforce";

export default {
  optional: "Opcjonalne",
  sectionsLabel: "Sekcje profilu kadrowego",
  statusSr: { done: ", gotowe", todo: ", wymaga twojej uwagi", optional: ", opcjonalne" },
  couldNotConfirm: "Nie udało się potwierdzić wpisu",
  confirmed: (name: string) => `Wpis potwierdzony: ${name}`,
  confirm: "Potwierdź",
} satisfies Translation<typeof en>;
