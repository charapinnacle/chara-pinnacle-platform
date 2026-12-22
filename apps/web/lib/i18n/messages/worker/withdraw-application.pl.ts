import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./withdraw-application";

export default {
  button: "Wycofaj aplikację",
  dialogTitle: "Wycofać tę aplikację?",
  summary: (job: string, employer: string) => `Twoja aplikacja: ${job}, ${employer}.`,
  consequence: "Pracodawca natychmiast traci dostęp do twoich dokumentów. Możesz aplikować ponownie, dopóki oferta jest otwarta.",
  cancel: "Anuluj",
  withdraw: "Wycofaj",
  withdrawing: "Wycofywanie",
  withdrawn: "Aplikacja wycofana",
  notWithdrawn: "Aplikacja nie została wycofana",
} satisfies Translation<typeof en>;
