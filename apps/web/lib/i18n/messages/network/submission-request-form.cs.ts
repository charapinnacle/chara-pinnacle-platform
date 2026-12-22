import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-request-form";

export default {
  notSent: "Žádost nebyla odeslána",
  sent: "Žádost odeslána",
  alreadyWaiting: "Žádost na tuto adresu už čekala na odpověď kandidáta.",
  emailLabel: "E-mailová adresa kandidáta",
  emailHelp: (max: number) =>
    `Kandidát dostane žádost na tuto adresu a odpoví na ni ve svém účtu pracovníka. Nejvýše ${formatCount(max, "cs")} znaků.`,
  noteLabel: "Poznámka pro kandidáta (nepovinné)",
  noteHelp: (counter: string) => `Poznámku si přečte kandidát, a jakmile schválí, také zaměstnavatel. ${counter}.`,
  sending: "Odesílá se",
  send: "Odeslat žádost",
} satisfies Translation<typeof en>;
