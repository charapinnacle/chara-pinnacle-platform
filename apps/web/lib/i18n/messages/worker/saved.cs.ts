import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved";

export default {
  title: "Uložené nabídky práce",
  description:
    "Váš užší výběr, od nejnovějších. Nabídka, která už není otevřená, je zde označena a nějakou dobu po uzavření ze seznamu zmizí.",
  notRemoved: "Nabídka nebyla odebrána",
  removed: "Nabídka odebrána z uložených",
  open: "Otevřená",
  noLongerOpen: "Již není otevřená",
  applied: "Žádost odeslána",
  unavailable: "Tato nabídka práce už není k dispozici",
  savedOn: (date: string) => `Uloženo <time>${date}</time>`,
  viewApplication: (title: string) => `Zobrazit vaši žádost<sr>: ${title}</sr>`,
  quickApply: (title: string) => `Rychlá žádost<sr>: ${title}</sr>`,
  unsave: (title: string) => `Odebrat z uložených<sr>, nabídka: ${title}</sr>`,
  noLongerAvailable: "již není k dispozici",
  noMoreOnPage: "Na této stránce už nejsou další uložené nabídky",
  backToFirstPage: "Zpět na první stránku",
  emptyTitle: "Zatím nemáte uložené nabídky",
  emptyDescription: "Uložte si nabídku, aby tu zůstala.",
  findJobs: "Najít práci",
  nextPage: "Další stránka",
} satisfies Translation<typeof en>;
