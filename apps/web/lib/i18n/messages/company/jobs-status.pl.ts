import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-status";

export default {
  notChanged: "Status nie został zmieniony",
  allowanceUsed: (planName: string, limit: number) => `W planie ${planName} opublikowano już wszystkie bezpłatne oferty (${limit} z ${limit}).`,
  openInUse: (planName: string, used: number, limit: number) => `Otwarte oferty w planie ${planName}: ${used} z ${limit}.`,
  notOpened: "Ta oferta pracy nie została otwarta.",
  makeRoom: "Wstrzymaj lub zamknij inną ofertę, aby zwolnić miejsce, albo <link>zmień plan na wyższy</link>.",
  upgrade: "Zmień plan na wyższy",
  stagesUnchanged: "Ich etapy się nie zmieniają. <link>Przejrzyj kandydatów na tę ofertę</link>, aby każdemu przekazać ostateczną decyzję.",
  cancel: "Anuluj",
  listNotLoaded: "Nie udało się wczytać ofert pracy",
} satisfies Translation<typeof en>;
