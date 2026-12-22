import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-status";

export default {
  notChanged: "Stav se nezměnil",
  allowanceUsed: (planName: string, limit: number) => `V tarifu ${planName} jsou zveřejněné všechny nabídky zdarma (${limit} z ${limit}).`,
  openInUse: (planName: string, used: number, limit: number) => `Otevřené nabídky v tarifu ${planName}: ${used} z ${limit}.`,
  notOpened: "Tato nabídka práce nebyla otevřena.",
  makeRoom: "Pozastavte nebo uzavřete jinou nabídku, abyste uvolnili místo, nebo <link>přejděte na vyšší tarif</link>.",
  upgrade: "Přejděte na vyšší tarif",
  stagesUnchanged: "Jejich fáze se nemění. <link>Projděte uchazeče o tuto nabídku</link> a každému sdělte konečné rozhodnutí.",
  cancel: "Zrušit",
  listNotLoaded: "Nabídky práce se nepodařilo načíst",
} satisfies Translation<typeof en>;
